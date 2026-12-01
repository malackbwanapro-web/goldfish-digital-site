'use client';

import { useState } from 'react';
import { ServiceFAQ } from '../data/servicesData';

interface Props {
  faqs: ServiceFAQ[];
}

const DEFAULT_CATEGORIES = [
  'Investment and ROI',
  'Timeline and delivery',
  'Operational load',
  'Sovereignty and control',
  'Commercial proof',
];

export default function FaqAccordion({ faqs }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleCopy = (e: React.MouseEvent, text: string, index: number) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const categoryLabel =
          faq.category || DEFAULT_CATEGORIES[index % DEFAULT_CATEGORIES.length];

        return (
          <div
            key={index}
            className={`border rounded-xl overflow-hidden transition-colors duration-200 ${
              isOpen
                ? 'border-[var(--accent-gold)]/50 bg-[var(--bg-surface)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]/20 hover:border-[var(--border-accent)]'
            }`}
          >
            {/* Header / Question Button */}
            <button
              type="button"
              onClick={() => toggleIndex(index)}
              className="w-full py-5 px-6 flex items-start justify-between gap-4 text-left cursor-pointer group"
              aria-expanded={isOpen}
            >
              <div className="flex flex-col items-start pr-2">
                <span className="text-xs text-[var(--accent-gold-ink)] px-2.5 py-0.5 rounded bg-[var(--accent-gold)]/10 border border-[var(--accent-gold)]/20 font-semibold mb-2">
                  {categoryLabel}
                </span>
                <span className="font-bold text-[15px] lg:text-[16px] text-[var(--text-core)] group-hover:text-[var(--accent-gold-ink)] transition-colors duration-200 leading-snug">
                  {faq.question}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`w-7 h-7 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-sm font-mono text-[var(--text-muted)] transition-transform duration-200 shrink-0 mt-1 ${
                  isOpen
                    ? 'rotate-180 border-[var(--accent-gold)] text-[var(--accent-gold-ink)] bg-[var(--accent-gold)]/10'
                    : 'group-hover:border-[var(--accent-gold)]/50'
                }`}
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>

            {/* Answer body */}
            {isOpen && (
              <div className="border-t border-[var(--border-subtle)] p-6 bg-[var(--bg-surface)]/80 flex flex-col gap-4">
                <p className="text-sm lg:text-[15px] text-[var(--text-core)] leading-relaxed font-normal">
                  {faq.answer}
                </p>

                <div className="flex items-center justify-end pt-2 border-t border-[var(--border-subtle)]/50">
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, `${faq.question}\n\n${faq.answer}`, index)}
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--accent-gold-ink)] transition-colors py-1.5 px-3 rounded bg-[var(--bg-primary)]/50 border border-[var(--border-subtle)] min-h-[36px]"
                    title="Copy question and answer to clipboard"
                  >
                    {copiedIndex === index ? (
                      <>
                        <svg aria-hidden="true" className="w-3.5 h-3.5 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-emerald-700 font-semibold">Copied</span>
                      </>
                    ) : (
                      <>
                        <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <span>Copy Q&amp;A</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
