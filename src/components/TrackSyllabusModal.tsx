'use client';

import { useEffect, useState } from 'react';
import { LEARNING_TRACKS, LearningTrack } from '../data/editorialData';

interface TrackSyllabusModalProps {
  track: LearningTrack | null;
  completedGuideIds: string[];
  onToggleGuideComplete: (guideId: string) => void;
  onSelectTrack: (track: LearningTrack) => void;
  onClose: () => void;
}

export function TrackSyllabusModal({
  track,
  completedGuideIds,
  onToggleGuideComplete,
  onSelectTrack,
  onClose,
}: TrackSyllabusModalProps) {
  const [expandedGuideId, setExpandedGuideId] = useState<string | null>(null);

  useEffect(() => {
    if (!track) return;
    setExpandedGuideId(track.guides[0]?.id ?? null);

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
  }, [track, onClose]);

  if (!track) return null;

  const completedCount = track.guides.filter((g) => completedGuideIds.includes(g.id)).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="track-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-gutter-sm sm:p-gutter-lg"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] rounded-md border border-light-outline-variant bg-light-surface-container-lowest flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
              {track.icon}
            </span>
            <span className="font-label text-label-md uppercase text-light-primary">
              GENERATIVE AI CURRICULUM · {track.kicker}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close track curriculum"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
            <span>Close</span>
          </button>
        </div>

        {/* Track Switcher Strip */}
        <div className="px-gutter-lg py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap gap-gutter-xs">
          {LEARNING_TRACKS.map((item) => {
            const active = item.id === track.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTrack(item)}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <h2
                id="track-modal-title"
                className="font-headline text-display-md-mobile sm:text-headline-lg text-light-on-surface"
              >
                {track.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {track.description}
              </p>
            </div>
            <div className="shrink-0 font-label text-label-md text-light-primary tabular-nums">
              {completedCount} / {track.guides.length} MODULES COMPLETED
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {track.guides.map((guide) => {
              const isDone = completedGuideIds.includes(guide.id);
              const isExpanded = expandedGuideId === guide.id;

              return (
                <div
                  key={guide.id}
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
                >
                  <div className="p-gutter-md flex items-start justify-between gap-gutter-md">
                    <button
                      type="button"
                      onClick={() => setExpandedGuideId(isExpanded ? null : guide.id)}
                      className="flex-1 text-left flex items-start gap-gutter-md group"
                    >
                      <span className="font-label text-label-md text-light-primary tabular-nums pt-0.5 shrink-0">
                        {guide.number}.
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                          {guide.title}
                        </span>
                        <span className="font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums">
                          {guide.level} · {guide.duration}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleGuideComplete(guide.id)}
                      aria-pressed={isDone}
                      className={`px-gutter-sm py-gutter-xs rounded border font-label text-label-sm uppercase whitespace-nowrap shrink-0 transition-colors ${
                        isDone
                          ? 'border-light-primary bg-light-primary text-light-on-primary'
                          : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:border-light-primary'
                      }`}
                    >
                      {isDone ? 'Completed' : 'Mark Done'}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-sm">
                      <p className="font-body text-body-md text-light-on-surface">
                        {guide.summary}
                      </p>
                      {guide.codePreview && (
                        <pre className="p-gutter-md rounded bg-light-inverse-surface text-light-inverse-on-surface font-label text-body-sm overflow-x-auto">
                          <code>{guide.codePreview}</code>
                        </pre>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
