'use client';

interface ExecutiveSummaryProps {
  category: string;
  readTime: string;
  keyTakeaways?: string[];
  roiMetric?: string;
}

export default function ExecutiveSummary({
  category,
  readTime,
  keyTakeaways,
  roiMetric,
}: ExecutiveSummaryProps) {
  if (!keyTakeaways?.length) return null;
  const defaultTakeaways: string[] = [];

  const takeaways = keyTakeaways && keyTakeaways.length > 0 ? keyTakeaways : defaultTakeaways;

  return (
    <div className="card-brand p-6 lg:p-8 rounded-2xl border border-[var(--accent-gold)]/30 bg-[var(--bg-surface)]/80 shadow-md relative overflow-hidden mb-12">
      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gold)] animate-pulse" />
            <span className="text-xs font-semibold text-[var(--accent-gold)]">
              30-Second Executive Summary
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
            <span>Pillar: {category}</span>
            <span aria-hidden="true">/</span>
            <span>Read time: {readTime}</span>
          </div>
        </div>

        <h3 className="text-base lg:text-lg font-black text-[var(--text-core)] mb-3">
          Core Strategic Takeaways at a Glance:
        </h3>

        <ul className="space-y-2.5 mb-6">
          {takeaways.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs text-[var(--text-core)]/90 leading-relaxed font-light">
              <svg
                className="w-3.5 h-3.5 text-[var(--accent-gold)] mt-0.5 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
          {roiMetric ? (
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-gold)] font-semibold">
              <svg
                className="w-3.5 h-3.5 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
              <span>Impact Benchmark: {roiMetric}</span>
            </span>
          ) : (
            <span className="text-[var(--accent-gold)] font-semibold">
              Planning notes
            </span>
          )}
          <a
            href="#article-body"
            className="inline-flex items-center gap-1.5 text-[var(--accent-gold)] hover:underline font-semibold"
          >
            <span>Read In-Depth Technical Blueprint</span>
            <svg
              className="w-3.5 h-3.5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
