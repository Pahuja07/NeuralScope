'use client';

import { EditorialArticle, LEAD_STORY, STREAM_ARTICLES } from '../data/editorialData';
import { ResilientImage } from './ResilientImage';

interface HeroNewsroomProps {
  onOpenArticle: (article: EditorialArticle) => void;
}

const ACCENT_COLOR_CLASS: Record<EditorialArticle['accentColor'], string> = {
  primary: 'text-light-primary',
  secondary: 'text-light-secondary',
  tertiary: 'text-light-tertiary',
};

export function HeroNewsroom({ onOpenArticle }: HeroNewsroomProps) {
  const hfHighlights = STREAM_ARTICLES.filter(
    (item) => item.format === 'huggingface-research'
  );

  return (
    <section
      id="ai"
      className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin pt-gutter-lg lg:pt-gutter-xl pb-section border-b border-light-outline-variant"
    >
      {/* Top Front-Page Verge Split: 8-col Hero + 4-col Storystream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start pb-gutter-xl border-b border-light-outline-variant">
        {/* Lead Breaking Story (8 columns on desktop) */}
        <article className="lg:col-span-8 flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => onOpenArticle(LEAD_STORY)}
            className="group block w-full text-left rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <div className="aspect-video w-full overflow-hidden bg-light-surface-container">
              <ResilientImage
                src={LEAD_STORY.imageUrl || ''}
                alt={LEAD_STORY.imageAlt || LEAD_STORY.title}
                fallbackTitle={LEAD_STORY.title}
                fallbackIcon="memory"
                className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-surface-enter ease-surface-enter"
              />
            </div>
          </button>

          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md">
              {LEAD_STORY.badge && (
                <span className="uppercase text-light-secondary font-semibold">
                  {LEAD_STORY.badge}
                </span>
              )}
              <span aria-hidden="true" className="text-light-outline-variant">
                /
              </span>
              <span className="uppercase text-light-primary">{LEAD_STORY.kicker}</span>
              <span aria-hidden="true" className="text-light-outline-variant">
                ·
              </span>
              <span className="text-light-on-surface-variant tabular-nums">
                {LEAD_STORY.readTime}
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              <button
                type="button"
                onClick={() => onOpenArticle(LEAD_STORY)}
                className="text-left hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
              >
                {LEAD_STORY.title}
              </button>
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              {LEAD_STORY.deck}
            </p>

            <div className="pt-gutter-xs flex flex-wrap items-center gap-gutter-md font-label text-label-md text-light-on-surface-variant tabular-nums">
              <span className="text-light-on-surface">By {LEAD_STORY.author}</span>
              <span aria-hidden="true" className="text-light-outline-variant">
                ·
              </span>
              <span>{LEAD_STORY.updatedAt}</span>
            </div>
          </div>
        </article>

        {/* Right Sidebar: Verge-Style "Today's Storystream" */}
        <aside
          aria-label="Today's Storystream"
          className="lg:col-span-4 flex flex-col lg:border-l lg:border-light-outline-variant lg:pl-gutter-lg"
        >
          <div className="flex items-baseline justify-between border-b-2 border-light-on-surface pb-gutter-sm mb-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface tracking-tight">
              Today&apos;s Storystream
            </h2>
            <span className="font-label text-label-sm text-light-secondary uppercase font-semibold">
              THE VERGE WIRE
            </span>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            {STREAM_ARTICLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenArticle(item)}
                className="group text-left py-gutter-md first:pt-gutter-sm flex flex-col gap-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
              >
                <header className="flex items-center justify-between gap-gutter-sm w-full font-label text-label-sm">
                  <span className={`uppercase ${ACCENT_COLOR_CLASS[item.accentColor]}`}>
                    {item.kicker}
                    {item.format === 'huggingface-research' ? ' · PAPER & CODE' : ''}
                  </span>
                  <span className="text-light-on-surface-variant tabular-nums shrink-0">
                    {item.updatedAt}
                  </span>
                </header>
                <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                  {item.deck}
                </p>
              </button>
            ))}
          </div>
        </aside>
      </div>

      {/* Hugging Face-Style Technical Blog & Open-Weight Research Spotlight */}
      <div className="pt-gutter-xl">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-md mb-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-tertiary font-semibold">
              OPEN-SOURCE AI RESEARCH
            </span>
            <span aria-hidden="true" className="text-light-outline-variant">
              /
            </span>
            <span className="font-label text-label-md text-light-on-surface-variant">
              Hugging Face-style reproducible releases, model cards &amp; benchmarks
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {hfHighlights.map((paper) => (
            <article
              key={paper.id}
              className="h-full flex flex-col rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm text-light-on-surface-variant">
                <span className="uppercase text-light-primary font-semibold">
                  {paper.hfMeta?.modelId}
                </span>
                <span className="tabular-nums">
                  {paper.hfMeta?.license} · {paper.readTime}
                </span>
              </div>

              <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                <button
                  type="button"
                  onClick={() => onOpenArticle(paper)}
                  className="text-left hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                >
                  {paper.title}
                </button>
              </h3>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {paper.deck}
              </p>

              <div className="mt-auto pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm font-label text-label-sm">
                <span className="text-light-on-surface-variant tabular-nums">
                  {paper.hfMeta?.paperId} · {paper.hfMeta?.parameters}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenArticle(paper)}
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Read Paper &amp; Code</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
