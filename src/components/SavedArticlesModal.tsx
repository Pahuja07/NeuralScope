'use client';

import { useEffect } from 'react';
import { ALL_ARTICLES, EditorialArticle } from '../data/editorialData';

interface SavedArticlesModalProps {
  isOpen: boolean;
  savedIds: string[];
  onClose: () => void;
  onOpenArticle: (article: EditorialArticle) => void;
  onRemoveBookmark: (articleId: string) => void;
}

export function SavedArticlesModal({
  isOpen,
  savedIds,
  onClose,
  onOpenArticle,
  onRemoveBookmark,
}: SavedArticlesModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedArticles = savedIds
    .map((id) => ALL_ARTICLES.find((a) => a.id === id))
    .filter((a): a is EditorialArticle => Boolean(a));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-gutter-sm sm:p-gutter-lg"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] rounded-md border border-light-outline-variant bg-light-surface-container-lowest flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-primary">
              PERSONAL READING LIST
            </span>
            <h2 id="saved-modal-title" className="font-headline text-headline-md text-light-on-surface">
              Saved Stories &amp; Tutorials
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved reading list"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
            <span>Close</span>
          </button>
        </div>

        <div className="overflow-y-auto p-gutter-lg flex flex-col divide-y divide-light-outline-variant">
          {savedArticles.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant py-gutter-lg text-center">
              No saved articles yet. Click &ldquo;Save&rdquo; while reading any story or tutorial to
              bookmark it here.
            </p>
          ) : (
            savedArticles.map((item) => (
              <div
                key={item.id}
                className="py-gutter-md first:pt-0 last:pb-0 flex items-start justify-between gap-gutter-md"
              >
                <button
                  type="button"
                  onClick={() => {
                    onOpenArticle(item);
                    onClose();
                  }}
                  className="text-left flex-1 flex flex-col gap-gutter-xs group"
                >
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    {item.kicker} · {item.readTime}
                  </span>
                  <span className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                    {item.title}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    By {item.author}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveBookmark(item.id)}
                  aria-label={`Remove ${item.title} from saved`}
                  className="px-gutter-sm py-gutter-xs rounded border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant hover:text-light-error hover:border-light-error shrink-0"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
