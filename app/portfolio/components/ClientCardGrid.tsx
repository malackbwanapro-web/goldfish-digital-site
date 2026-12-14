'use client';

import Link from 'next/link';
import type { ActualClientProject } from '../data/actualClientsData';

interface ClientCardGridProps {
  clients: ActualClientProject[];
  expandedClientId: string | null;
  onToggleExpand: (id: string) => void;
}

export default function ClientCardGrid({
  clients,
  expandedClientId,
  onToggleExpand,
}: ClientCardGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {clients.map((client) => {
        const isExpanded = expandedClientId === client.id;

        return (
          <div
            key={client.id}
            className="card-brand flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)]/60 transition-colors duration-300 rounded-2xl overflow-hidden relative group"
          >
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: client.brandColors.primary }}
            />

            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shadow-inner"
                    style={{
                      backgroundColor: client.brandColors.bgTint,
                      color: client.brandColors.primary,
                      border: `1px solid ${client.brandColors.borderTint}`,
                    }}
                  >
                    {client.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-[var(--text-muted)]">
                      {client.sector}
                    </span>
                    <span className="text-xs text-[var(--text-core)] font-semibold">
                      {client.location.split('•')[0]}
                    </span>
                  </div>
                </div>

                <a
                  href={client.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors"
                  title="Visit live production website"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span>Live</span>
                  <svg aria-hidden="true" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </div>

              <h3 className="text-lg font-black text-[var(--text-core)] mb-2 group-hover:text-[var(--accent-gold)] transition-colors leading-snug">
                <a href={client.liveUrl} target="_blank" rel="noopener noreferrer">
                  {client.name}
                </a>
              </h3>

              <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed mb-5 line-clamp-3">
                {client.tagline}
              </p>

              <div
                className="p-3 rounded-xl border mb-5 flex items-center justify-between"
                style={{
                  backgroundColor: client.brandColors.bgTint,
                  borderColor: client.brandColors.borderTint,
                }}
              >
                <div className="flex flex-col">
                  <span className="text-xs text-[var(--text-muted)]">
                    Key Telemetry
                  </span>
                  <span className="text-xs font-bold text-[var(--text-core)]">
                    {client.metrics.label}
                  </span>
                </div>
                <span
                  className="text-sm font-mono font-black tracking-tight"
                  style={{ color: client.brandColors.primary }}
                >
                  {client.metrics.value}
                </span>
              </div>

              <div className="space-y-2 mb-5 flex-grow">
                <span className="text-xs text-[var(--text-muted)] block font-semibold">
                  Engineered Solutions
                </span>
                {client.deliverables.slice(0, 2).map((del, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[var(--text-core)]/90 leading-tight">
                    <svg aria-hidden="true" className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className="font-light text-xs">{del}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
                {client.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-0.5 rounded bg-[var(--bg-primary)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 -mx-6 -mb-6 p-6 space-y-3 animate-fadeIn">
                  <div className="text-xs text-[var(--accent-gold-ink)] font-bold">
                    Full Architecture Breakdown
                  </div>
                  <ul className="space-y-2 text-xs text-[var(--text-core)] font-light">
                    {client.deliverables.map((del, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <svg aria-hidden="true" className="w-3.5 h-3.5 text-[var(--accent-gold)] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 text-xs text-[var(--text-muted)]">
                    Verified Domain: <span className="text-[var(--text-core)] font-semibold">{client.domain}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-[var(--bg-primary)]/40 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onToggleExpand(client.id)}
                className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-core)] transition-colors flex items-center gap-1"
              >
                <span>{isExpanded ? 'Less Info' : 'Specs'}</span>
                <svg
                  aria-hidden="true"
                  className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              <div className="flex items-center gap-3">
                {client.caseStudySlug && (
                  <Link
                    href={`/portfolio/${client.caseStudySlug}`}
                    className="inline-flex items-center gap-1 text-xs text-[var(--accent-gold-ink)] hover:underline font-semibold"
                  >
                    <span>Teardown</span>
                    <svg aria-hidden="true" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                )}

                <a
                  href={client.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--text-core)] hover:bg-[var(--accent-gold)] text-[var(--bg-primary)] hover:text-[var(--ink-on-gold)] text-xs font-semibold transition-colors shadow-sm"
                >
                  <span>Visit Site</span>
                  <svg aria-hidden="true" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
