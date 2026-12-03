'use client';

import { useEffect, useMemo, useState } from 'react';
import { AI_TOOLS_DIRECTORY, AIToolCategoryCard } from '../data/editorialData';

export type ToolModalFilter = 'all' | 'writing' | 'coding' | 'productivity';

interface ToolsDirectoryModalProps {
  isOpen: boolean;
  initialCategory: AIToolCategoryCard['id'] | 'all';
  onClose: () => void;
}

export function ToolsDirectoryModal({
  isOpen,
  initialCategory,
  onClose,
}: ToolsDirectoryModalProps) {
  const [filter, setFilter] = useState<ToolModalFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setFilter(initialCategory === 'comparisons' ? 'all' : initialCategory);
    setQuery('');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, initialCategory, onClose]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AI_TOOLS_DIRECTORY.filter((tool) => {
      const matchesCat = filter === 'all' || tool.categoryId === filter;
      const matchesQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.bestFor.toLowerCase().includes(q) ||
        tool.verdict.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [filter, query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tools-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-gutter-sm sm:p-gutter-lg"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] rounded-md border border-light-outline-variant bg-light-surface-container-lowest flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-secondary">
              NEURALSCOPE LABS · BENCHMARK DIRECTORY
            </span>
            <h2
              id="tools-modal-title"
              className="font-headline text-headline-lg text-light-on-surface"
            >
              AI Tools &amp; Head-to-Head Comparisons
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI tools directory"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
            <span>Close</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="px-gutter-lg py-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap gap-gutter-xs">
            {(
              [
                { id: 'all', label: 'All Comparisons' },
                { id: 'writing', label: 'Writing Tools' },
                { id: 'coding', label: 'Coding Tools' },
                { id: 'productivity', label: 'Productivity' },
              ] as { id: ToolModalFilter; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools by name or use case..."
            className="w-full md:w-64 rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs font-body text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
          />
        </div>

        {/* Comparison Table */}
        <div className="overflow-y-auto p-gutter-lg">
          {filteredTools.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant py-gutter-lg text-center">
              No AI tools match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="overflow-x-auto rounded border border-light-outline-variant">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-sm uppercase text-light-on-surface-variant">
                    <th className="p-gutter-md">Tool</th>
                    <th className="p-gutter-md">Pricing</th>
                    <th className="p-gutter-md">Latency</th>
                    <th className="p-gutter-md">Benchmark</th>
                    <th className="p-gutter-md">Privacy / Hosting</th>
                    <th className="p-gutter-md">Editorial Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-sm tabular-nums">
                  {filteredTools.map((tool) => (
                    <tr
                      key={tool.id}
                      className="bg-light-surface-container-lowest hover:bg-light-surface-container-low transition-colors"
                    >
                      <td className="p-gutter-md align-top">
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-headline text-title-md text-light-on-surface">
                            {tool.name}
                          </span>
                          <span className="font-label text-label-sm uppercase text-light-secondary">
                            {tool.categoryLabel}
                          </span>
                        </div>
                      </td>
                      <td className="p-gutter-md align-top text-light-on-surface whitespace-nowrap">
                        {tool.pricing}
                      </td>
                      <td className="p-gutter-md align-top text-light-primary whitespace-nowrap">
                        {tool.latency}
                      </td>
                      <td className="p-gutter-md align-top text-light-on-surface font-medium whitespace-nowrap">
                        {tool.accuracyScore}
                      </td>
                      <td className="p-gutter-md align-top text-light-on-surface-variant">
                        {tool.localDeployment}
                      </td>
                      <td className="p-gutter-md align-top text-light-on-surface max-w-xs">
                        <p className="text-pretty">{tool.verdict}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
