'use client';

import { LEARNING_TRACKS, LearningTrack } from '../data/editorialData';

interface LearningTracksSectionProps {
  onOpenTrack: (track: LearningTrack) => void;
  onExploreAllGuides: () => void;
  completedGuideIds: string[];
}

export function LearningTracksSection({
  onOpenTrack,
  onExploreAllGuides,
  completedGuideIds,
}: LearningTracksSectionProps) {
  return (
    <section
      id="generative-ai"
      className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section border-b border-light-outline-variant"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-gutter-md mb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-primary">
            GENERATIVE AI
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
            Learn Generative AI
          </h2>
        </div>
        <button
          type="button"
          onClick={onExploreAllGuides}
          className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
        >
          <span>Explore All Guides</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        {LEARNING_TRACKS.map((track) => {
          const completedInTrack = track.guides.filter((g) =>
            completedGuideIds.includes(g.id)
          ).length;

          return (
            <article
              key={track.id}
              className="h-full flex flex-col rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg gap-gutter-md"
            >
              <header className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md uppercase text-light-primary">
                    {track.kicker}
                  </span>
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    {track.icon}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  {track.title}
                </h3>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {track.description}
              </p>
              <footer className="mt-auto pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  {completedInTrack > 0
                    ? `${completedInTrack}/${track.guides.length} DONE`
                    : track.guideCountLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenTrack(track)}
                  className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                >
                  <span>Start Track</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
