'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const LOG_TEMPLATES = [
  'INITIALIZING GROWTH STATE NODE {id}',
  'PARSING INBOUND LEAD STREAM: WhatsApp Cloud API [OK]',
  'ENTITY SCHEMA VALIDATED: LocalBusiness & Service via schema.org [OK]',
  'PERFORMANCE AUDIT: Edge TTFB 38ms | Lighthouse Core Web Vitals 98/100',
  'GEO OPTIMIZATION: Indexing knowledge graph entity for AI search',
  'AUTOMATING DIRECT BOOKING: M-Pesa STK push webhook dispatched [OK]',
  'RECONCILING REVENUE LEDGER: OTA commission bypass: 0% fee [SUCCESS]',
  'LEAD QUALIFICATION AGENT: routing verified buyer inquiry to sales lead',
  'ATTRIBUTION EVENT: Server-side GA4 + Meta CAPI purchase matched [OK]',
  'SYNCHRONIZING REPOSITORY: Next.js 15 edge cache revalidated'
];

const SCHEMAS = ['hospitality_reservation', 'realestate_lead_intake', 'sme_order_pipeline', 'seo_entity_graph'];
const AGENT_NODES = ['lead_qualifier_agent', 'direct_booking_concierge', 'seo_crawler_agent'];

export default function CodeTerminal() {
  const [activeTab, setActiveTab] = useState<'architecture' | 'calculator' | 'terminal'>('architecture');
  const [selectedSector, setSelectedSector] = useState<'hospitality' | 'realestate' | 'sme'>('hospitality');
  const [currency, setCurrency] = useState<'KES' | 'USD'>('KES');

  // Terminal state
  const [logs, setLogs] = useState<string[]>([]);
  const [throughput, setThroughput] = useState(14240);
  const [latency, setLatency] = useState(38);
  const [activeNodes, setActiveNodes] = useState(8);
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculator state (SME & Hospitality oriented)
  const [calcMode, setCalcMode] = useState<'ota' | 'admin'>('ota');
  
  // OTA Calc (Hospitality)
  const [monthlyBookings, setMonthlyBookings] = useState(25);
  const [avgNightRateKES, setAvgNightRateKES] = useState(15000);
  const [avgNightRateUSD, setAvgNightRateUSD] = useState(120);
  const [otaCommissionPct, setOtaCommissionPct] = useState(20);

  // Admin Calc (SME)
  const [teamSize, setTeamSize] = useState(5);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState(12);
  const [hourlyRateKES, setHourlyRateKES] = useState(1200);
  const [hourlyRateUSD, setHourlyRateUSD] = useState(15);

  // Computations
  const currentNightRate = currency === 'KES' ? avgNightRateKES : avgNightRateUSD;
  const monthlyGrossRevenue = monthlyBookings * currentNightRate;
  const annualOtaLeak = Math.round(monthlyGrossRevenue * (otaCommissionPct / 100) * 12);
  const directBookingRecovery = Math.round(annualOtaLeak * 0.65); // 65% direct recovery benchmark

  const currentHourlyRate = currency === 'KES' ? hourlyRateKES : hourlyRateUSD;
  const weeklyHoursSaved = Math.round(teamSize * manualHoursPerWeek * 0.70);
  const annualAdminSavings = Math.round(weeklyHoursSaved * 52 * currentHourlyRate);

  // Initialize logs & intervals
  useEffect(() => {
    const initialLogs = [
      'GOLDFISH DIGITAL GROWTH & AI SYSTEM [v2.4.0]',
      'CONNECTING TO DIANI COASTAL & NAIROBI EDGE NETWORK...',
      'VERIFYING CORE WEB VITALS: LCP 0.8s | CLS 0.02 [OK]',
      'KDPA 2019 & GDPR DATA PRIVACY SHIELD: ACTIVE',
      'MONITORING ACTIVE WHATSAPP AI ASSISTANT QUEUES...'
    ];
    setLogs(initialLogs);

    const telemetryInterval = setInterval(() => {
      setThroughput(prev => Math.floor(prev + (Math.random() * 200 - 100)));
      setLatency(prev => Math.max(18, Math.floor(prev + (Math.random() * 4 - 2))));
      setActiveNodes(() => Math.floor(Math.random() * 4) + 6);
    }, 1800);

    const logInterval = setInterval(() => {
      const template = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
      const log = template
        .replace('{id}', Math.floor(Math.random() * 1000 + 100).toString())
        .replace('{schema}', SCHEMAS[Math.floor(Math.random() * SCHEMAS.length)])
        .replace('{agentNode}', AGENT_NODES[Math.floor(Math.random() * AGENT_NODES.length)]);

      const timestamp = new Date().toISOString().split('T')[1].slice(0, 8);
      setLogs(prev => [...prev.slice(-35), `[${timestamp}] ${log}`]);
    }, 2200);

    return () => {
      clearInterval(telemetryInterval);
      clearInterval(logInterval);
    };
  }, []);

  useEffect(() => {
    if (activeTab === 'terminal' && containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs, activeTab]);

  return (
    <div className="w-full h-full bg-[var(--surface-code)] rounded-2xl border border-[var(--glass-border)] overflow-hidden flex flex-col text-xs">
      
      {/* Header & Mode Switcher */}
      <div className="w-full bg-[var(--glass-bg-start)] border-b border-white/10 flex items-center justify-between px-3 md:px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 block" />
          </div>

          {/* Mode Tabs */}
          <div className="flex items-center bg-[var(--surface-night)] p-0.5 rounded-lg border border-white/10">
            <button
              onClick={() => setActiveTab('architecture')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors duration-200 ${
                activeTab === 'architecture'
                  ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)] shadow-sm'
                  : 'text-[var(--white-muted)] hover:text-white'
              }`}
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0">
                <path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8l1-5.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
              <span>Architecture</span>
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors duration-200 ${
                activeTab === 'calculator'
                  ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)] shadow-sm'
                  : 'text-[var(--white-muted)] hover:text-white'
              }`}
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0">
                <path d="M2.5 13.5h11M4.5 11V7.5M8 11V4.5M11.5 11V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <span>ROI simulator</span>
            </button>
            <button
              onClick={() => setActiveTab('terminal')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors duration-200 ${
                activeTab === 'terminal'
                  ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)] shadow-sm'
                  : 'text-[var(--white-muted)] hover:text-white'
              }`}
            >
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0">
                <path d="M3 5l3 3-3 3M8 11h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Logs</span>
            </button>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-400 font-medium text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Diani HQ online
        </span>
      </div>

      {/* ── TAB 1: GROWTH ARCHITECTURE (DEFAULT PREVIEW) ── */}
      {activeTab === 'architecture' && (
        <div className="flex-1 p-5 flex flex-col justify-between text-gray-200 space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
              <span className="text-xs text-[var(--accent-gold)] font-semibold">
                Select your industry focus
              </span>
              <span className="text-xs text-[var(--white-muted)]">Targeted systems</span>
            </div>

            {/* Sector Selector Chips */}
            <div className="grid grid-cols-3 gap-1.5 mb-4">
              <button
                type="button"
                onClick={() => setSelectedSector('hospitality')}
                className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-center transition-colors text-xs font-semibold ${
                  selectedSector === 'hospitality'
                    ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)]'
                    : 'bg-[var(--glass-bg-start)] text-gray-300 hover:bg-white/10'
                }`}
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0">
                  <path d="M2.5 14V3.5a1 1 0 011-1h5a1 1 0 011 1V14M9.5 7h3a1 1 0 011 1v6M1.5 14h13M5 5.5h2M5 8h2M5 10.5h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Hospitality</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedSector('realestate')}
                className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-center transition-colors text-xs font-semibold ${
                  selectedSector === 'realestate'
                    ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)]'
                    : 'bg-[var(--glass-bg-start)] text-gray-300 hover:bg-white/10'
                }`}
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0">
                  <path d="M2 7.5L8 2.5l6 5M3.5 6.5V13.5h9V6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Real estate</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedSector('sme')}
                className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-center transition-colors text-xs font-semibold ${
                  selectedSector === 'sme'
                    ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)]'
                    : 'bg-[var(--glass-bg-start)] text-gray-300 hover:bg-white/10'
                }`}
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 shrink-0">
                  <path d="M2.5 11.5L6.5 7.5l2.5 2.5 4.5-5M10.5 5h3v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Growing SME</span>
              </button>
            </div>

            {/* Sector Visual Pipeline */}
            {selectedSector === 'hospitality' && (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-[var(--glass-bg-start)] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white font-bold">Direct Booking &amp; OTA Freedom Engine</span>
                    <span className="text-emerald-400 text-xs font-medium">+58% direct bookings</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs text-[var(--white-muted)] pt-2 border-t border-white/10">
                    <div>
                      <span className="text-[var(--white-muted)] block">Step 01</span>
                      <strong className="text-gray-200">Sub-1s mobile web</strong>
                    </div>
                    <div>
                      <span className="text-[var(--white-muted)] block">Step 02</span>
                      <strong className="text-gray-200">WhatsApp concierge</strong>
                    </div>
                    <div>
                      <span className="text-[var(--white-muted)] block">Step 03</span>
                      <strong className="text-gray-200">0% commission pay</strong>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-[var(--glass-bg-start)] border border-white/10">
                    <span className="text-[var(--white-muted)] block">OTA savings</span>
                    <span className="text-[var(--accent-gold)] font-bold text-sm">Save 18% to 25%</span>
                    <span className="text-[var(--white-muted)] block text-xs">Eliminate middleman cut</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[var(--glass-bg-start)] border border-white/10">
                    <span className="text-[var(--white-muted)] block">Speed benchmark</span>
                    <span className="text-emerald-400 font-bold text-sm">98/100 Core Web</span>
                    <span className="text-[var(--white-muted)] block text-xs">Sub-second edge caching</span>
                  </div>
                </div>
              </div>
            )}

            {selectedSector === 'realestate' && (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-[var(--glass-bg-start)] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white font-bold">High-Intent Buyer Pipeline &amp; CRM</span>
                    <span className="text-emerald-400 text-xs font-medium">45-sec response</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs text-[var(--white-muted)] pt-2 border-t border-white/10">
                    <div>
                      <span className="text-[var(--white-muted)] block">Step 01</span>
                      <strong className="text-gray-200">Meta/Google Ads</strong>
                    </div>
                    <div>
                      <span className="text-[var(--white-muted)] block">Step 02</span>
                      <strong className="text-gray-200">WhatsApp AI nurture</strong>
                    </div>
                    <div>
                      <span className="text-[var(--white-muted)] block">Step 03</span>
                      <strong className="text-gray-200">Pre-qualified leads</strong>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-[var(--glass-bg-start)] border border-white/10">
                    <span className="text-[var(--white-muted)] block">Lead acceleration</span>
                    <span className="text-[var(--accent-gold)] font-bold text-sm">12x faster</span>
                    <span className="text-[var(--white-muted)] block text-xs">Instant qualification</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[var(--glass-bg-start)] border border-white/10">
                    <span className="text-[var(--white-muted)] block">ROAS focus</span>
                    <span className="text-blue-400 font-bold text-sm">Target 3.5x to 5x</span>
                    <span className="text-[var(--white-muted)] block text-xs">Server-side CAPI tracking</span>
                  </div>
                </div>
              </div>
            )}

            {selectedSector === 'sme' && (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-[var(--glass-bg-start)] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white font-bold">Autonomous WhatsApp &amp; Workflow Suite</span>
                    <span className="text-emerald-400 text-xs font-medium">15+ hrs saved/wk</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs text-[var(--white-muted)] pt-2 border-t border-white/10">
                    <div>
                      <span className="text-[var(--white-muted)] block">Step 01</span>
                      <strong className="text-gray-200">24/7 lead capture</strong>
                    </div>
                    <div>
                      <span className="text-[var(--white-muted)] block">Step 02</span>
                      <strong className="text-gray-200">Automated follow-up</strong>
                    </div>
                    <div>
                      <span className="text-[var(--white-muted)] block">Step 03</span>
                      <strong className="text-gray-200">Direct M-Pesa</strong>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-[var(--glass-bg-start)] border border-white/10">
                    <span className="text-[var(--white-muted)] block">Labor reclaimed</span>
                    <span className="text-[var(--accent-gold)] font-bold text-sm">60+ hrs/mo</span>
                    <span className="text-[var(--white-muted)] block text-xs">Zero manual chat typing</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[var(--glass-bg-start)] border border-white/10">
                    <span className="text-[var(--white-muted)] block">Compliance</span>
                    <span className="text-emerald-400 font-bold text-sm font-mono">KDPA 2019</span>
                    <span className="text-[var(--white-muted)] block text-xs">Encrypted data handling</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="w-full btn-primary py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <span>Audit your business architecture</span>
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="w-4 h-4 shrink-0">
              <path d="M3 8h10m-4-4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      )}

      {/* ── TAB 2: MULTI-CURRENCY ROI & LEAKAGE SIMULATOR ── */}
      {activeTab === 'calculator' && (
        <div className="flex-1 p-5 flex flex-col justify-between text-gray-200 space-y-4">
          <div className="space-y-3">
            {/* Top toggles: Calculator Mode & Currency */}
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center gap-1 bg-[var(--glass-bg-start)] p-0.5 rounded-lg">
                <button
                  type="button"
                  onClick={() => setCalcMode('ota')}
                  className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors ${
                    calcMode === 'ota' ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)]' : 'text-[var(--white-muted)]'
                  }`}
                >
                  OTA leak (hotels)
                </button>
                <button
                  type="button"
                  onClick={() => setCalcMode('admin')}
                  className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors ${
                    calcMode === 'admin' ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)]' : 'text-[var(--white-muted)]'
                  }`}
                >
                  Admin time (SMEs)
                </button>
              </div>

              {/* Currency Selector */}
              <div className="flex items-center gap-1 bg-[var(--glass-bg-start)] p-0.5 rounded-lg border border-white/10">
                <button
                  type="button"
                  onClick={() => setCurrency('KES')}
                  className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors ${
                    currency === 'KES' ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)]' : 'text-[var(--white-muted)]'
                  }`}
                >
                  KES
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors ${
                    currency === 'USD' ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)]' : 'text-[var(--white-muted)]'
                  }`}
                >
                  USD ($)
                </button>
              </div>
            </div>

            {/* Mode A: OTA Commission Calculator */}
            {calcMode === 'ota' && (
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between text-[var(--white-muted)] mb-1">
                    <span>Monthly guest bookings:</span>
                    <strong className="text-[var(--accent-gold)]"><span className="font-mono">{monthlyBookings}</span> stays</strong>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="150"
                    value={monthlyBookings}
                    onChange={(e) => setMonthlyBookings(Number(e.target.value))}
                    className="w-full accent-[var(--accent-gold)] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[var(--white-muted)] mb-1">
                    <span>Avg nightly rate ({currency}):</span>
                    <strong className="text-[var(--accent-gold)] font-mono">
                      {currency === 'KES' ? `KES ${avgNightRateKES.toLocaleString()}` : `$${avgNightRateUSD}`}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={currency === 'KES' ? 5000 : 40}
                    max={currency === 'KES' ? 80000 : 600}
                    step={currency === 'KES' ? 1000 : 10}
                    value={currency === 'KES' ? avgNightRateKES : avgNightRateUSD}
                    onChange={(e) => {
                      if (currency === 'KES') setAvgNightRateKES(Number(e.target.value));
                      else setAvgNightRateUSD(Number(e.target.value));
                    }}
                    className="w-full accent-[var(--accent-gold)] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[var(--white-muted)] mb-1">
                    <span>Current OTA commission fee:</span>
                    <strong className="text-red-400 font-mono">{otaCommissionPct}%</strong>
                  </div>
                  <input
                    type="range"
                    min="12"
                    max="25"
                    value={otaCommissionPct}
                    onChange={(e) => setOtaCommissionPct(Number(e.target.value))}
                    className="w-full accent-red-400 cursor-pointer"
                  />
                </div>

                {/* Outcome Box */}
                <div className="p-3 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-start)] grid grid-cols-2 gap-3 items-center">
                  <div>
                    <span className="text-xs text-red-400 block">Current annual OTA bleed</span>
                    <span className="text-base md:text-lg font-black font-mono text-red-400">
                      {currency === 'KES' ? `KES ${(annualOtaLeak / 1000000).toFixed(2)}M` : `$${annualOtaLeak.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-emerald-400 block">Recoverable margin</span>
                    <span className="text-base md:text-lg font-black font-mono text-emerald-400">
                      +{currency === 'KES' ? `KES ${(directBookingRecovery / 1000000).toFixed(2)}M` : `$${directBookingRecovery.toLocaleString()}`}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Mode B: SME Admin Hours Calculator */}
            {calcMode === 'admin' && (
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between text-[var(--white-muted)] mb-1">
                    <span>Staff / team members handling admin:</span>
                    <strong className="text-[var(--accent-gold)]"><span className="font-mono">{teamSize}</span> people</strong>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="25"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-[var(--accent-gold)] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[var(--white-muted)] mb-1">
                    <span>Manual WhatsApp/admin hours per person/week:</span>
                    <strong className="text-[var(--accent-gold)]"><span className="font-mono">{manualHoursPerWeek}</span> hrs/wk</strong>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="30"
                    value={manualHoursPerWeek}
                    onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
                    className="w-full accent-[var(--accent-gold)] cursor-pointer"
                  />
                </div>

                {/* Outcome Box */}
                <div className="p-3 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg-start)] grid grid-cols-2 gap-3 items-center">
                  <div>
                    <span className="text-xs text-[var(--white-muted)] block">Hours automated / year</span>
                    <span className="text-base md:text-lg font-black font-mono text-white">
                      {(weeklyHoursSaved * 52).toLocaleString()} hrs
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[var(--accent-gold)] block">Value of reclaimed time</span>
                    <span className="text-base md:text-lg font-black font-mono text-[var(--accent-gold)]">
                      {currency === 'KES' ? `KES ${(annualAdminSavings / 1000).toFixed(0)}k` : `$${annualAdminSavings.toLocaleString()}`}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/contact"
            className="w-full btn-primary py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <span>Reclaim this revenue</span>
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="w-4 h-4 shrink-0">
              <path d="M3 8h10m-4-4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      )}

      {/* ── TAB 3: LIVE TERMINAL LOGS ── */}
      {activeTab === 'terminal' && (
        <>
          <div ref={containerRef} className="flex-1 p-4 overflow-y-auto space-y-1.5 select-none h-60 md:h-72 scrollbar-thin font-mono text-xs text-green-500/80">
            {logs.map((log, index) => {
              let lineClass = 'text-green-500/70';
              if (log.includes('[OK]') || log.includes('[SUCCESS]')) {
                lineClass = 'text-green-400 font-bold';
              } else if (log.includes('GOLDFISH') || log.includes('GROWTH')) {
                lineClass = 'text-[var(--accent-gold)]';
              } else if (log.includes('ROUTING') || log.includes('ATTRIBUTION')) {
                lineClass = 'text-blue-400';
              }
              return (
                <div key={index} className={`leading-relaxed break-all ${lineClass}`}>
                  <span className="text-gray-600 mr-2">$</span>
                  {log}
                </div>
              );
            })}
          </div>

          <div className="bg-[var(--glass-bg-start)] border-t border-white/10 p-3 grid grid-cols-3 gap-3 text-center text-xs">
            <div>
              <span className="text-[var(--white-muted)] block text-xs">Throughput</span>
              <span className="text-[var(--accent-gold)] font-bold text-xs">
                <span className="font-mono">{throughput.toLocaleString()}</span> <span className="text-xs text-[var(--white-muted)]">ev/m</span>
              </span>
            </div>
            <div className="border-x border-white/10 px-1">
              <span className="text-[var(--white-muted)] block text-xs">Edge latency</span>
              <span className="text-white font-bold text-xs">
                <span className="font-mono">{latency}</span> <span className="text-xs text-[var(--white-muted)]">ms</span>
              </span>
            </div>
            <div>
              <span className="text-[var(--white-muted)] block text-xs">Security</span>
              <span className="text-emerald-400 font-mono font-bold text-xs">
                KDPA 2019
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
