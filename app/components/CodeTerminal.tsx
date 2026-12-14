'use client';

import { useState, useEffect, useRef } from 'react';
import ArchitectureTab, { type ArchitectureSector } from './code-terminal/ArchitectureTab';
import RoiSimulatorTab from './code-terminal/RoiSimulatorTab';
import LiveTelemetryTab from './code-terminal/LiveTelemetryTab';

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
  'SYNCHRONIZING REPOSITORY: Next.js 15 edge cache revalidated',
];

const SCHEMAS = ['hospitality_reservation', 'realestate_lead_intake', 'sme_order_pipeline', 'seo_entity_graph'];
const AGENT_NODES = ['lead_qualifier_agent', 'direct_booking_concierge', 'seo_crawler_agent'];

export default function CodeTerminal() {
  const [activeTab, setActiveTab] = useState<'architecture' | 'calculator' | 'terminal'>('architecture');
  const [selectedSector, setSelectedSector] = useState<ArchitectureSector>('hospitality');

  const [logs, setLogs] = useState<string[]>([]);
  const [throughput, setThroughput] = useState(14240);
  const [latency, setLatency] = useState(38);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLogs([
      'GOLDFISH DIGITAL GROWTH & AI SYSTEM [v2.4.0]',
      'CONNECTING TO DIANI COASTAL & NAIROBI EDGE NETWORK...',
      'VERIFYING CORE WEB VITALS: LCP 0.8s | CLS 0.02 [OK]',
      'KDPA 2019 & GDPR DATA PRIVACY SHIELD: ACTIVE',
      'MONITORING ACTIVE WHATSAPP AI ASSISTANT QUEUES...',
    ]);

    const telemetryInterval = setInterval(() => {
      setThroughput((prev) => Math.floor(prev + (Math.random() * 200 - 100)));
      setLatency((prev) => Math.max(18, Math.floor(prev + (Math.random() * 4 - 2))));
    }, 1800);

    const logInterval = setInterval(() => {
      const template = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
      const log = template
        .replace('{id}', Math.floor(Math.random() * 1000 + 100).toString())
        .replace('{schema}', SCHEMAS[Math.floor(Math.random() * SCHEMAS.length)])
        .replace('{agentNode}', AGENT_NODES[Math.floor(Math.random() * AGENT_NODES.length)]);

      const timestamp = new Date().toISOString().split('T')[1].slice(0, 8);
      setLogs((prev) => [...prev.slice(-35), `[${timestamp}] ${log}`]);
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
      <div className="w-full bg-[var(--glass-bg-start)] border-b border-white/10 flex items-center justify-between px-3 md:px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 block" />
          </div>

          <div className="flex items-center bg-[var(--surface-night)] p-0.5 rounded-lg border border-white/10">
            <button
              type="button"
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
              type="button"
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
              type="button"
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

      {activeTab === 'architecture' && (
        <ArchitectureTab
          selectedSector={selectedSector}
          onSelectSector={setSelectedSector}
        />
      )}
      {activeTab === 'calculator' && <RoiSimulatorTab />}
      {activeTab === 'terminal' && (
        <LiveTelemetryTab
          logs={logs}
          throughput={throughput}
          latency={latency}
          containerRef={containerRef}
        />
      )}
    </div>
  );
}
