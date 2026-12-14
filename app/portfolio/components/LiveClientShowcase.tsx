'use client';

import { useState, useMemo } from 'react';
import { ACTUAL_CLIENTS, CLIENT_SECTORS } from '../data/actualClientsData';
import ClientCardGrid from './ClientCardGrid';
import ClientSpecTable from './ClientSpecTable';

export default function LiveClientShowcase() {
  const [selectedSector, setSelectedSector] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [expandedClientId, setExpandedClientId] = useState<string | null>(null);

  // Filter clients based on sector and search query
  const filteredClients = useMemo(() => {
    return ACTUAL_CLIENTS.filter((client) => {
      const matchesSector =
        selectedSector === 'all' || client.sectorSlug === selectedSector;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        client.name.toLowerCase().includes(q) ||
        client.domain.toLowerCase().includes(q) ||
        client.sector.toLowerCase().includes(q) ||
        client.location.toLowerCase().includes(q) ||
        client.tagline.toLowerCase().includes(q) ||
        client.techStack.some((t) => t.toLowerCase().includes(q));

      return matchesSector && matchesSearch;
    });
  }, [selectedSector, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedClientId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="verified-clients" className="py-20 px-6 lg:px-10 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[var(--text-core)] leading-tight">
              Actual Client Systems Running in Production
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-light mt-3 leading-relaxed">
              Real businesses running on custom web platforms, local search domination frameworks, and high-conversion booking engines engineered by Goldfish Marketing.
            </p>
          </div>

          {/* View Mode Toggle (Desktop) */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-core)]'
                }`}
                aria-label="Grid View"
              >
                <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  viewMode === 'table'
                    ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-core)]'
                }`}
                aria-label="Table Spec View"
              >
                <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
                </svg>
                <span>Spec Matrix</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar: Sector Tabs & Search */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-[var(--bg-surface)] p-3 rounded-2xl border border-[var(--border-subtle)] shadow-sm">
          {/* Sector Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-hide py-1">
            {CLIENT_SECTORS.map((sector) => {
              const isActive = selectedSector === sector.slug;
              return (
                <button
                  key={sector.slug}
                  type="button"
                  onClick={() => setSelectedSector(sector.slug)}
                  className={`py-1.5 px-3.5 rounded-xl text-xs font-semibold transition-colors duration-200 flex items-center gap-1.5 cursor-pointer flex-shrink-0 ${
                    isActive
                      ? 'bg-[var(--text-core)] text-[var(--bg-primary)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-core)] hover:bg-[var(--bg-primary)]'
                  }`}
                >
                  <span>{sector.name}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full tabular-nums ${
                      isActive
                        ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)] font-bold'
                        : 'bg-[var(--border-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    {sector.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px] flex-shrink-0">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-[var(--text-muted)]">
              <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clients, tech or sector…"
              aria-label="Search clients, tech or sector"
              className="w-full bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-xl pl-9 pr-8 py-1.5 text-xs text-[var(--text-core)] placeholder-[var(--text-muted)] focus:border-[var(--accent-gold)] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-2.5 flex items-center text-xs text-[var(--text-muted)] hover:text-[var(--text-core)]"
              >
                <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Results Counter if Filtered */}
        {(selectedSector !== 'all' || searchQuery) && (
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] -mt-4 px-1">
            <span>
              Showing {filteredClients.length} of {ACTUAL_CLIENTS.length} client platforms
            </span>
            <button
              type="button"
              onClick={() => {
                setSelectedSector('all');
                setSearchQuery('');
              }}
              className="text-[var(--accent-gold-ink)] hover:underline font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {viewMode === 'grid' ? (
          <ClientCardGrid
            clients={filteredClients}
            expandedClientId={expandedClientId}
            onToggleExpand={toggleExpand}
          />
        ) : (
          <ClientSpecTable clients={filteredClients} />
        )}

        {/* Empty State */}
        {filteredClients.length === 0 && (
          <div className="text-center py-16 p-8 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="w-12 h-12 rounded-full bg-[var(--bg-primary)] flex items-center justify-center mx-auto mb-3 text-[var(--text-muted)]">
              <svg aria-hidden="true" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <h4 className="text-base font-bold text-[var(--text-core)] mb-1">
              No clients found matching &ldquo;{searchQuery}&rdquo;
            </h4>
            <p className="text-xs text-[var(--text-muted)] font-light max-w-sm mx-auto mb-4">
              Try adjusting your search query or selecting a different sector filter tab above.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSector('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[var(--accent-gold)] text-[var(--ink-on-gold)] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Show All 9 Clients
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
