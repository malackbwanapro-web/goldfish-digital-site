'use client';

import Link from 'next/link';

export type ArchitectureSector = 'hospitality' | 'realestate' | 'sme';

interface ArchitectureTabProps {
  selectedSector: ArchitectureSector;
  onSelectSector: (sector: ArchitectureSector) => void;
}

export default function ArchitectureTab({
  selectedSector,
  onSelectSector,
}: ArchitectureTabProps) {
  return (
    <div className="flex-1 p-5 flex flex-col justify-between text-gray-200 space-y-4">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
          <span className="text-xs text-[var(--accent-gold)] font-semibold">
            Select your industry focus
          </span>
          <span className="text-xs text-[var(--white-muted)]">Targeted systems</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 mb-4">
          <button
            type="button"
            onClick={() => onSelectSector('hospitality')}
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
            onClick={() => onSelectSector('realestate')}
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
            onClick={() => onSelectSector('sme')}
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
  );
}
