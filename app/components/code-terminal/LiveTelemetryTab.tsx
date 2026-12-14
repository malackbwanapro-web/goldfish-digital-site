'use client';

import type { RefObject } from 'react';

interface LiveTelemetryTabProps {
  logs: string[];
  throughput: number;
  latency: number;
  containerRef: RefObject<HTMLDivElement>;
}

export default function LiveTelemetryTab({
  logs,
  throughput,
  latency,
  containerRef,
}: LiveTelemetryTabProps) {
  return (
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
  );
}
