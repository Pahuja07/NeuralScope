'use client';

import { AI_TOOL_CATEGORIES, AIToolCategoryCard } from '../data/editorialData';

interface AIToolsSectionProps {
  onOpenToolsModal: (categoryId: AIToolCategoryCard['id']) => void;
  onBrowseDirectory: () => void;
}

export function AIToolsSection({
  onOpenToolsModal,
  onBrowseDirectory,
}: AIToolsSectionProps) {
  return (
    <section
      id="ai-tools"
      className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section border-b border-light-outline-variant"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-gutter-md mb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-secondary">
            AI TOOLS &amp; REVIEWS
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
            AI Tools &amp; Comparisons
          </h2>
        </div>
        <button
          type="button"
          onClick={onBrowseDirectory}
          className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
        >
          <span>Browse Tool Directory</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        {AI_TOOL_CATEGORIES.map((card) => (
          <article
            key={card.id}
            className="h-full flex flex-col rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg gap-gutter-md"
          >
            <header className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md uppercase text-light-secondary">
                  {card.kicker}
                </span>
                <span
                  className="material-symbols-outlined text-title-md text-light-secondary"
                  aria-hidden="true"
                >
                  {card.icon}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                {card.title}
              </h3>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {card.description}
            </p>
            <footer className="mt-auto pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                {card.countLabel}
              </span>
              <button
                type="button"
                onClick={() => onOpenToolsModal(card.id)}
                className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
              >
                <span>{card.ctaLabel}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
