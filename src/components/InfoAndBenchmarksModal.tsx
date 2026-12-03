'use client';

import { FormEvent, useEffect, useState } from 'react';
import { EditorialArticle, LEAD_STORY } from '../data/editorialData';
import { FooterModalTopic } from './FooterSection';

export type UtilityModalState =
  | { kind: 'benchmarks' }
  | { kind: 'footer'; topic: FooterModalTopic }
  | null;

interface InfoAndBenchmarksModalProps {
  modalState: UtilityModalState;
  onClose: () => void;
  onOpenArticle: (article: EditorialArticle) => void;
}

export function InfoAndBenchmarksModal({
  modalState,
  onClose,
  onOpenArticle,
}: InfoAndBenchmarksModalProps) {
  const [contactSent, setContactSent] = useState(false);
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  useEffect(() => {
    if (!modalState) return;
    setContactSent(false);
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
  }, [modalState, onClose]);

  if (!modalState) return null;

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMessage.trim()) return;
    setContactSent(true);
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="utility-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-gutter-sm sm:p-gutter-lg"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] rounded-md border border-light-outline-variant bg-light-surface-container-lowest flex flex-col overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-md">
          <span className="font-label text-label-md uppercase text-light-primary">
            {modalState.kind === 'benchmarks'
              ? 'NEURALIPS & OPEN-WEIGHT BENCHMARKS 2026'
              : modalState.topic === 'standards'
              ? 'EDITORIAL STANDARDS'
              : modalState.topic === 'contact'
              ? 'CONTACT NEWSROOM'
              : 'RSS & DEVELOPER FEEDS'}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
            <span>Close</span>
          </button>
        </div>

        <div className="overflow-y-auto p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
          {modalState.kind === 'benchmarks' && (
            <>
              <div className="flex flex-col gap-gutter-xs">
                <h2
                  id="utility-modal-title"
                  className="font-headline text-headline-lg text-light-on-surface"
                >
                  Open-Weight Reasoning &amp; Memory Efficiency Leaderboard
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Measured at 32k context length using FP8 KV-cache quantization on 8xH200 pods.
                </p>
              </div>

              {LEAD_STORY.benchmarkTable && (
                <div className="overflow-x-auto rounded border border-light-outline-variant">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-sm uppercase text-light-on-surface-variant">
                        <th className="p-gutter-sm">Model</th>
                        <th className="p-gutter-sm">Weights</th>
                        <th className="p-gutter-sm">KV Footprint</th>
                        <th className="p-gutter-sm">Throughput</th>
                        <th className="p-gutter-sm">GPQA Diamond</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant font-body text-body-sm tabular-nums">
                      {LEAD_STORY.benchmarkTable.map((row) => (
                        <tr key={row.model} className="bg-light-surface-container-lowest">
                          <td className="p-gutter-sm font-semibold text-light-on-surface">
                            {row.model}
                          </td>
                          <td className="p-gutter-sm text-light-on-surface-variant">{row.weights}</td>
                          <td className="p-gutter-sm text-light-on-surface-variant">
                            {row.kvCacheFootprint}
                          </td>
                          <td className="p-gutter-sm text-light-primary font-medium">
                            {row.throughput}
                          </td>
                          <td className="p-gutter-sm text-light-on-surface font-medium">
                            {row.gpqaDiamond}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenArticle(LEAD_STORY);
                  }}
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors"
                >
                  <span>Read Full Memory-Wall Analysis</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </>
          )}

          {modalState.kind === 'footer' && modalState.topic === 'standards' && (
            <div className="flex flex-col gap-gutter-md">
              <h2
                id="utility-modal-title"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                NeuralScope Editorial &amp; Benchmark Standards
              </h2>
              <p className="font-body text-body-md text-light-on-surface leading-relaxed">
                Every model evaluation, coding agent test, and tutorial published on NeuralScope is
                independently reproduced by our engineering desk in San Francisco, London, and
                Zurich. We do not accept sponsored benchmark placements or undisclosed affiliate
                rankings.
              </p>
              <ul className="flex flex-col gap-gutter-sm list-disc pl-gutter-lg font-body text-body-md text-light-on-surface-variant">
                <li>All latency and VRAM metrics specify hardware topology, quantization, and context length.</li>
                <li>Tutorial code snippets are tested against pinned package releases before publication.</li>
                <li>Corrections and methodology updates are logged transparently at the top of each piece.</li>
              </ul>
            </div>
          )}

          {modalState.kind === 'footer' && modalState.topic === 'contact' && (
            <div className="flex flex-col gap-gutter-md">
              <h2
                id="utility-modal-title"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                Send a Tip or Pitch to the Newsroom
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Reach our editors regarding open-weight releases, reproducible research papers, or
                benchmark corrections.
              </p>

              <form onSubmit={handleContactSubmit} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Your Email</span>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="researcher@org.dev"
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Note or Paper Link</span>
                  <textarea
                    rows={3}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Share benchmark details, repo URL, or editorial inquiry..."
                    className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="self-start px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors"
                >
                  Send to Editors
                </button>
                {contactSent && (
                  <p role="status" className="font-label text-label-md text-light-primary">
                    Message received by the NeuralScope editorial desk. Thank you!
                  </p>
                )}
              </form>
            </div>
          )}

          {modalState.kind === 'footer' && modalState.topic === 'rss' && (
            <div className="flex flex-col gap-gutter-md">
              <h2
                id="utility-modal-title"
                className="font-headline text-headline-lg text-light-on-surface"
              >
                Syndication Feeds &amp; Open Benchmark JSON
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Subscribe in any feed reader or ingest our daily open-weight evaluation snapshots:
              </p>
              <div className="flex flex-col gap-gutter-sm font-label text-body-sm">
                <div className="p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-gutter-md">
                  <span className="text-light-on-surface">https://neuralscope.media/rss/all.xml</span>
                  <span className="text-light-primary uppercase">Full Journal RSS</span>
                </div>
                <div className="p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-gutter-md">
                  <span className="text-light-on-surface">https://neuralscope.media/rss/tutorials.xml</span>
                  <span className="text-light-tertiary uppercase">ML &amp; Data Tutorials</span>
                </div>
                <div className="p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-gutter-md">
                  <span className="text-light-on-surface">https://neuralscope.media/api/benchmarks-2026.json</span>
                  <span className="text-light-secondary uppercase">Benchmarks JSON</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
