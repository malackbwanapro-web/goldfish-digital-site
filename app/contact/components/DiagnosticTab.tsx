'use client';

import { useState } from 'react';
import { formatDiagnosticMessage } from '@/lib/formatters';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { SITE_CONFIG } from '@/lib/constants';
import type { LeadSubmissionPayload } from '@/lib/leads-api';

export const HURDLE_OPTIONS = [
  'High OTA commissions (18 to 25% leak)',
  'Sluggish mobile load speeds on 4G',
  'Low Google Maps and local search ranking',
  'Slow lead response and no after-hours automation',
  'High ad spend with unclear ROAS or attribution',
  'Outdated brand identity hurting pricing power',
];

const BUDGET_TIERS_KES = [
  'KShs 15,000 to 25,000',
  'KShs 50,000 to 80,000',
  'KShs 80,000 to 100,000',
  'KShs 100,000+',
  'I need guidance',
];

const BUDGET_TIERS_USD = [
  '$150 to $400',
  '$400 to $800',
  '$800+',
  'I need guidance',
];

interface DiagnosticTabProps {
  clientName: string;
  clientPhone: string;
  onNameChange: (name: string) => void;
  onPhoneChange: (phone: string) => void;
  sendLead: (payload: LeadSubmissionPayload) => Promise<string | null>;
  onWhatsAppUrlGenerated: (url: string) => void;
  isSubmitting: boolean;
  lastRequestId: string;
}

export default function DiagnosticTab({
  clientName,
  clientPhone,
  onNameChange,
  onPhoneChange,
  sendLead,
  onWhatsAppUrlGenerated,
  isSubmitting,
  lastRequestId,
}: DiagnosticTabProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [currency, setCurrency] = useState<'KES' | 'USD'>('KES');
  const [step1HasErrors, setStep1HasErrors] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [selectedHurdles, setSelectedHurdles] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState('');
  const [projectNotes, setProjectNotes] = useState('');
  const [hasSubmittedDiagnostic, setHasSubmittedDiagnostic] = useState(false);

  const activeBudgetTiers = currency === 'KES' ? BUDGET_TIERS_KES : BUDGET_TIERS_USD;

  const toggleHurdle = (hurdle: string) => {
    setSelectedHurdles((prevHurdles) =>
      prevHurdles.includes(hurdle)
        ? prevHurdles.filter((item) => item !== hurdle)
        : [...prevHurdles, hurdle]
    );
  };

  const handleDiagnosticSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !email || !companyName) return;

    const requestId = await sendLead({
      intent: 'diagnostic',
      name: clientName,
      companyName,
      website,
      phone: clientPhone,
      email,
      budget: `${selectedBudget || 'Not specified'} (${currency})`,
      painPoints: selectedHurdles,
      message: projectNotes,
    });

    const formattedMessage = formatDiagnosticMessage({
      refId: requestId || 'GFM-PENDING',
      name: clientName,
      company: companyName,
      website,
      phone: clientPhone,
      email,
      budget: selectedBudget,
      currency,
      hurdles: selectedHurdles,
      notes: projectNotes,
    });

    const targetUrl = buildWhatsAppUrl(formattedMessage);
    onWhatsAppUrlGenerated(targetUrl);

    if (requestId) {
      setHasSubmittedDiagnostic(true);
    }
  };

  return (
    <div className="card-brand p-8 lg:p-12">
      {hasSubmittedDiagnostic ? (
        <div className="p-8 text-center rounded-2xl border border-emerald-600/30 bg-emerald-500/5 my-4">
          <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-700 flex items-center justify-center mx-auto mb-4">
            <svg aria-hidden="true" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-600/30 text-emerald-800 text-xs font-bold mb-3">
            Reference ID: {lastRequestId || 'GFM-PENDING'}
          </div>
          <h3 className="text-2xl font-black text-[var(--text-core)] mb-2">
            Confidential Diagnostic Intake Received
          </h3>
          <p className="text-sm text-[var(--text-muted)] max-w-lg mx-auto mb-4 leading-relaxed">
            Thank you, <strong className="text-[var(--text-core)]">{clientName}</strong>. We will
            review your enquiry for <strong className="text-[var(--text-core)]">{companyName}</strong>.
          </p>
          <div className="bg-[var(--bg-primary)] p-4 rounded-xl border border-[var(--border-subtle)] max-w-md mx-auto mb-6 text-xs text-[var(--text-muted)] text-left space-y-2">
            <p>
              <strong>Status:</strong> Accepted by our email provider; delivery pending.
            </p>
            <p>
              <strong>Delivery:</strong> We will follow up at{' '}
              <span className="text-[var(--accent-gold-ink)]">{email}</span> to agree the next steps.
            </p>
            <p>
              <strong>Need Urgent Support?</strong> Direct line:{' '}
              <a
                href={`tel:+${SITE_CONFIG.WHATSAPP_NUMBER}`}
                className="text-[var(--accent-gold-ink)] font-bold underline"
              >
                {SITE_CONFIG.PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setHasSubmittedDiagnostic(false);
              setCurrentStep(1);
            }}
            className="btn-outline text-xs py-2 px-6"
          >
            Submit Additional Project
          </button>
        </div>
      ) : (
        <form onSubmit={handleDiagnosticSubmit} className="space-y-8">
          {/* Stepper Header */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
            <div>
              <p className="text-xs font-semibold text-[var(--accent-gold-ink)] mb-1">
                Problem and scope intake
              </p>
              <h2 className="text-2xl font-black tracking-tight text-[var(--text-core)]">
                Tell us the problem. We’ll engineer the outcome.
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((stepNum) => (
                <button
                  type="button"
                  key={stepNum}
                  aria-label={`Step ${stepNum}`}
                  aria-current={currentStep === stepNum ? 'step' : undefined}
                  onClick={() => setCurrentStep(stepNum as 1 | 2 | 3)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs cursor-pointer transition-colors ${
                    currentStep === stepNum
                      ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)] font-bold'
                      : currentStep > stepNum
                      ? 'bg-emerald-500/15 text-emerald-700 border border-emerald-600/30'
                      : 'bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  {stepNum}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 1: BUSINESS BASICS */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                Step 1: Your Business Profile
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <label className="field-label" htmlFor="diagName">
                    Full name
                  </label>
                  <input
                    id="diagName"
                    autoComplete="name"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => {
                      onNameChange(e.target.value);
                      if (step1HasErrors) setStep1HasErrors(false);
                    }}
                    placeholder="Your full name *"
                    className={`w-full p-3.5 rounded-xl bg-[var(--bg-primary)] border text-sm text-[var(--text-core)] ${
                      step1HasErrors && !clientName
                        ? 'border-red-600 bg-red-500/5'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  />
                </div>
                <div className="min-w-0">
                  <label className="field-label" htmlFor="diagCompany">
                    Business name
                  </label>
                  <input
                    id="diagCompany"
                    autoComplete="organization"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (step1HasErrors) setStep1HasErrors(false);
                    }}
                    placeholder="Business / Company name *"
                    className={`w-full p-3.5 rounded-xl bg-[var(--bg-primary)] border text-sm text-[var(--text-core)] ${
                      step1HasErrors && !companyName
                        ? 'border-red-600 bg-red-500/5'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <label className="field-label" htmlFor="diagEmail">
                    Email
                  </label>
                  <input
                    id="diagEmail"
                    autoComplete="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (step1HasErrors) setStep1HasErrors(false);
                    }}
                    placeholder="Your business email *"
                    className={`w-full p-3.5 rounded-xl bg-[var(--bg-primary)] border text-sm text-[var(--text-core)] ${
                      step1HasErrors && !email
                        ? 'border-red-600 bg-red-500/5'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  />
                </div>
                <div className="min-w-0">
                  <label className="field-label" htmlFor="diagPhone">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="diagPhone"
                    autoComplete="tel"
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => {
                      onPhoneChange(e.target.value);
                      if (step1HasErrors) setStep1HasErrors(false);
                    }}
                    placeholder="Phone / WhatsApp number *"
                    className={`w-full p-3.5 rounded-xl bg-[var(--bg-primary)] border text-sm text-[var(--text-core)] ${
                      step1HasErrors && !clientPhone
                        ? 'border-red-600 bg-red-500/5'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  />
                </div>
              </div>
              <div className="min-w-0">
                <label className="field-label" htmlFor="diagWebsite">
                  Website or social profile
                </label>
                <input
                  id="diagWebsite"
                  autoComplete="url"
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="Website or social link (e.g. https://yourbusiness.co.ke)"
                  className="w-full p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-core)]"
                />
              </div>

              {step1HasErrors && (
                <p role="alert" className="text-xs text-red-700 bg-red-500/10 border border-red-500/30 p-3 rounded-lg">
                  Please provide your full name, company, email, and phone or WhatsApp to continue.
                </p>
              )}

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (!clientName || !companyName || !email || !clientPhone) {
                      setStep1HasErrors(true);
                      return;
                    }
                    setStep1HasErrors(false);
                    setCurrentStep(2);
                  }}
                  className="btn-primary text-sm py-3 px-8 whitespace-nowrap"
                >
                  Continue to Step 2: Key Hurdles
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: OPERATIONAL HURDLES */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <h3 className="text-base font-bold text-[var(--text-core)] mb-2">
                Step 2: What Are Your Core Operational Bottlenecks?
              </h3>
              <p className="text-sm text-[var(--text-muted)]">
                Select all that currently apply to your business:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HURDLE_OPTIONS.map((hurdle, idx) => {
                  const isSelected = selectedHurdles.includes(hurdle);
                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => toggleHurdle(hurdle)}
                      className={`min-h-[48px] p-4 rounded-xl border text-left text-xs font-medium transition-colors flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-[var(--accent-gold)]/10 border-[var(--accent-gold)] text-[var(--text-core)]'
                          : 'bg-[var(--bg-primary)]/40 border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-gold)]/50'
                      }`}
                    >
                      <span>{hurdle}</span>
                      <span className="text-sm font-bold shrink-0" aria-hidden="true">
                        {isSelected ? 'Selected' : '+'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="btn-outline text-sm py-2.5 px-6 whitespace-nowrap"
                >
                  Back to Step 1
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="btn-primary text-sm py-3 px-8 whitespace-nowrap"
                >
                  Continue to Step 3: Budget &amp; Scope
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SME BUDGET CALIBRATION */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h3 className="text-base font-bold text-[var(--text-core)]">
                  Step 3: SME Budget Band &amp; Additional Context
                </h3>
                <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrency('KES');
                      setSelectedBudget('');
                    }}
                    className={`min-h-[36px] px-3 py-1 rounded transition-colors ${
                      currency === 'KES'
                        ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)] font-bold'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    KES
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrency('USD');
                      setSelectedBudget('');
                    }}
                    className={`min-h-[36px] px-3 py-1 rounded transition-colors ${
                      currency === 'USD'
                        ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)] font-bold'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    USD
                  </button>
                </div>
              </div>

              {/* Budget Options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeBudgetTiers.map((tier) => (
                  <button
                    type="button"
                    key={tier}
                    onClick={() => setSelectedBudget(tier)}
                    className={`min-h-[44px] p-3.5 rounded-xl border text-center text-xs font-mono transition-colors ${
                      selectedBudget === tier
                        ? 'bg-[var(--accent-gold)] border-[var(--accent-gold)] text-[var(--ink-on-gold)] font-bold'
                        : 'bg-[var(--bg-primary)]/40 border-[var(--border-subtle)] text-[var(--text-core)] hover:border-[var(--accent-gold)]/50'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>

              <div>
                <div className="min-w-0">
                  <label className="field-label" htmlFor="diagNotes">
                    Any specific notes or questions for our engineering audit?
                  </label>
                  <textarea
                    id="diagNotes"
                    autoComplete="off"
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    rows={3}
                    placeholder="e.g. We want to stop relying on Booking.com for 80% of our guests and need direct M-Pesa bookings…"
                    className="w-full p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-core)] leading-relaxed"
                  />
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="btn-outline text-sm py-2.5 px-6 whitespace-nowrap"
                >
                  Back to Step 2
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto btn-primary text-sm py-3.5 px-8 whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <span>Submitting…</span>
                  ) : (
                    <span>Submit project enquiry</span>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
