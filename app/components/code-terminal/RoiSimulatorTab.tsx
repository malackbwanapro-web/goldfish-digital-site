'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RoiSimulatorTab() {
  const [currency, setCurrency] = useState<'KES' | 'USD'>('KES');
  const [calcMode, setCalcMode] = useState<'ota' | 'admin'>('ota');

  const [monthlyBookings, setMonthlyBookings] = useState(25);
  const [avgNightRateKES, setAvgNightRateKES] = useState(15000);
  const [avgNightRateUSD, setAvgNightRateUSD] = useState(120);
  const [otaCommissionPct, setOtaCommissionPct] = useState(20);

  const [teamSize, setTeamSize] = useState(5);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState(12);
  const [hourlyRateKES] = useState(1200);
  const [hourlyRateUSD] = useState(15);

  const currentNightRate = currency === 'KES' ? avgNightRateKES : avgNightRateUSD;
  const monthlyGrossRevenue = monthlyBookings * currentNightRate;
  const annualOtaLeak = Math.round(monthlyGrossRevenue * (otaCommissionPct / 100) * 12);
  const directBookingRecovery = Math.round(annualOtaLeak * 0.65);

  const currentHourlyRate = currency === 'KES' ? hourlyRateKES : hourlyRateUSD;
  const weeklyHoursSaved = Math.round(teamSize * manualHoursPerWeek * 0.7);
  const annualAdminSavings = Math.round(weeklyHoursSaved * 52 * currentHourlyRate);

  return (
    <div className="flex-1 p-5 flex flex-col justify-between text-gray-200 space-y-4">
      <div className="space-y-3">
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
  );
}
