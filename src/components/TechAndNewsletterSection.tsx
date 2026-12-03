'use client';

import { FormEvent, RefObject, useEffect, useState } from 'react';
import {
  ALL_ARTICLES,
  EditorialArticle,
  TECHCRUNCH_NEWS_RIVER,
} from '../data/editorialData';

interface TechAndNewsletterSectionProps {
  onOpenArticle: (article: EditorialArticle) => void;
  emailInputRef: RefObject<HTMLInputElement | null>;
}

const ACCENT_COLOR_CLASS: Record<EditorialArticle['accentColor'], string> = {
  primary: 'text-light-primary',
  secondary: 'text-light-secondary',
  tertiary: 'text-light-tertiary',
};

export function TechAndNewsletterSection({
  onOpenArticle,
  emailInputRef,
}: TechAndNewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('neuralscope_dispatch_email');
      if (saved) setSubscribedEmail(saved);
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const mostReadArticles = ALL_ARTICLES.slice(0, 4);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setErrorMsg('Please enter a valid work or personal email address.');
      return;
    }
    setErrorMsg(null);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setErrorMsg(data.error || 'Could not complete subscription.');
        return;
      }
    } catch {
      // allow graceful local persistence if offline
    }
    setSubscribedEmail(trimmed);
    try {
      localStorage.setItem('neuralscope_dispatch_email', trimmed);
    } catch {
      // ignore storage failure in private windows
    }
  };

  const handleResetSubscription = () => {
    setSubscribedEmail(null);
    setEmail('');
    try {
      localStorage.removeItem('neuralscope_dispatch_email');
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="technology"
      className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: TechCrunch-style Chronological News & Venture River (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex items-baseline justify-between border-b-2 border-light-on-surface pb-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-secondary">
                TECH &amp; VENTURE REPORTING
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Latest News &amp; Industry Analysis
              </h2>
            </div>
            <span className="font-label text-label-md uppercase text-light-on-surface-variant">
              THIS WEEK
            </span>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            {TECHCRUNCH_NEWS_RIVER.map((brief) => (
              <article
                key={brief.id}
                className="py-gutter-lg first:pt-gutter-sm flex flex-col gap-gutter-xs"
              >
                <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm">
                  <span
                    className={`uppercase font-semibold ${
                      ACCENT_COLOR_CLASS[brief.accentColor]
                    }`}
                  >
                    {brief.kicker}
                  </span>
                  <span aria-hidden="true" className="text-light-outline-variant">
                    ·
                  </span>
                  <span className="text-light-on-surface-variant tabular-nums">
                    {brief.publishedDate}
                  </span>
                  <span aria-hidden="true" className="text-light-outline-variant">
                    ·
                  </span>
                  <span className="text-light-on-surface-variant tabular-nums">
                    {brief.readTime}
                  </span>
                </div>

                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(brief)}
                    className="text-left hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                  >
                    {brief.title}
                  </button>
                </h3>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {brief.deck}
                </p>

                <div className="pt-gutter-xs flex items-center justify-between gap-gutter-sm font-label text-label-sm text-light-on-surface-variant">
                  <span className="text-light-on-surface">By {brief.author}</span>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(brief)}
                    className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline whitespace-nowrap"
                  >
                    <span>Read Story</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right: Most Popular Rail + Newsletter Dispatch (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          {/* TechCrunch-style Numbered Most Popular List */}
          <aside className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Most Read This Week
              </h3>
              <span className="font-label text-label-sm uppercase text-light-primary">
                TOP STORIES
              </span>
            </div>

            <ol className="flex flex-col divide-y divide-light-outline-variant">
              {mostReadArticles.map((story, idx) => (
                <li key={story.id} className="py-gutter-sm first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(story)}
                    className="w-full text-left flex items-start gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                  >
                    <span className="font-label text-headline-sm text-light-primary tabular-nums shrink-0 pt-0.5">
                      0{idx + 1}
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors text-balance">
                        {story.title}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {story.author} · {story.readTime}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ol>
          </aside>

          {/* Newsletter Signup Box */}
          <div
            id="newsletter"
            className="rounded-md border border-light-outline-variant bg-light-surface-container p-gutter-xl flex flex-col justify-between gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-primary">
                NEURALSCOPE DISPATCH
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                The morning briefing for AI builders and tech readers
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Every weekday at 8:00 AM PT: breaking model releases, key research papers, and one
                hands-on AI/ML &amp; Data Science tutorial.
              </p>
            </div>

            <form id="newsletter-form" onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Work or personal email
                </span>
                <input
                  ref={emailInputRef}
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="reader@neuralscope.ai"
                  aria-describedby="newsletter-hint"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
                <span
                  id="newsletter-hint"
                  className="font-body text-body-sm text-light-on-surface-variant"
                >
                  Zero spam. Unsubscribe in one click.
                </span>
              </label>

              <button
                id="newsletter-submit"
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span>Subscribe to Dispatch</span>
              </button>

              {errorMsg && (
                <p role="alert" className="font-label text-label-md text-light-error">
                  {errorMsg}
                </p>
              )}

              {subscribedEmail && (
                <div
                  id="newsletter-status"
                  role="status"
                  className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant"
                >
                  <p className="font-label text-label-md text-light-primary">
                    Subscribed ({subscribedEmail})! Check your inbox for tomorrow morning&apos;s AI
                    briefing.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetSubscription}
                    className="self-start font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-on-surface underline"
                  >
                    Change email address
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
