'use client';

import type { ActualClientProject } from '../data/actualClientsData';

interface ClientSpecTableProps {
  clients: ActualClientProject[];
}

export default function ClientSpecTable({ clients }: ClientSpecTableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 text-xs font-semibold text-[var(--text-muted)]">
            <th className="py-4 px-6 font-bold">Client / Brand</th>
            <th className="py-4 px-6 font-bold">Sector &amp; Location</th>
            <th className="py-4 px-6 font-bold">Telemetry Benchmark</th>
            <th className="py-4 px-6 font-bold">Key Architectural Stack</th>
            <th className="py-4 px-6 font-bold text-right">Production Link</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
          {clients.map((client) => (
            <tr
              key={client.id}
              className="hover:bg-[var(--bg-primary)]/40 transition-colors group"
            >
              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: client.brandColors.primary }}
                  />
                  <div>
                    <div className="font-bold text-[var(--text-core)] group-hover:text-[var(--accent-gold)] transition-colors">
                      {client.name}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {client.domain}
                    </div>
                  </div>
                </div>
              </td>

              <td className="py-4 px-6">
                <div className="text-[var(--text-core)] font-semibold">{client.sector}</div>
                <div className="text-xs text-[var(--text-muted)]">{client.location}</div>
              </td>

              <td className="py-4 px-6">
                <div className="font-bold font-mono text-emerald-700">
                  {client.metrics.value}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  {client.metrics.label}
                </div>
              </td>

              <td className="py-4 px-6">
                <div className="flex flex-wrap gap-1 max-w-xs">
                  {client.techStack.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-0.5 rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </td>

              <td className="py-4 px-6 text-right">
                <a
                  href={client.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors text-xs font-semibold"
                >
                  <span>Launch</span>
                  <svg aria-hidden="true" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
