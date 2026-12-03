'use client';

import { useEffect, useState } from 'react';
import { ALL_ARTICLES, EditorialArticle } from '../data/editorialData';
import { ResilientImage } from './ResilientImage';

interface ArticleReaderViewProps {
  article: EditorialArticle;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  onBack: () => void;
  onSelectArticle: (article: EditorialArticle) => void;
  onSubscribeClick: () => void;
}

export function ArticleReaderView({
  article,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onSelectArticle,
  onSubscribeClick,
}: ArticleReaderViewProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setReadProgress(0);

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      setReadProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // clipboard blocked fallback
    }
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/${article.anchor}`);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1800);
    }
  };

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const relatedArticles = (article.relatedIds || [])
    .map((id) => ALL_ARTICLES.find((a) => a.id === id))
    .filter((a): a is EditorialArticle => Boolean(a));

  const trendingSidebar = ALL_ARTICLES.filter((a) => a.id !== article.id).slice(0, 4);

  const formatBadgeLabel =
    article.format === 'huggingface-research'
      ? 'HUGGING FACE RESEARCH FORMAT'
      : article.format === 'av-tutorial'
      ? 'ANALYTICS VIDHYA HANDS-ON GUIDE'
      : article.format === 'techcrunch-news'
      ? 'TECHCRUNCH NEWS DISPATCH'
      : 'THE VERGE FEATURE ANALYSIS';

  return (
    <div className="bg-light-surface-container-lowest border-b border-light-outline-variant">
      {/* Sub-header Reading Bar + Progress Line */}
      <div className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Front Page</span>
            </button>
            <span aria-hidden="true" className="text-light-outline-variant hidden sm:inline">
              /
            </span>
            <span className="hidden sm:inline font-label text-label-sm uppercase text-light-on-surface-variant truncate">
              {formatBadgeLabel}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm font-label text-label-sm tabular-nums">
            <span className="text-light-on-surface-variant hidden md:inline">
              {readProgress}% READ
            </span>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {linkCopied ? 'check' : 'share'}
              </span>
              <span>{linkCopied ? 'Link Copied' : 'Share'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(article.id)}
              aria-pressed={isBookmarked}
              className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded border transition-colors whitespace-nowrap ${
                isBookmarked
                  ? 'border-light-primary bg-light-primary text-light-on-primary'
                  : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {isBookmarked ? 'bookmark_added' : 'bookmark_add'}
              </span>
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
        <div className="h-[2px] w-full bg-light-surface-container">
          <div
            className="h-full bg-light-primary transition-transform duration-state-change origin-left"
            style={{ transform: `scaleX(${readProgress / 100})` }}
          />
        </div>
      </div>

      {/* Main TechCrunch-Style 2-Column Reading Layout */}
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Primary Reading Column (8 cols) */}
          <article className="lg:col-span-8 flex flex-col gap-gutter-lg">
            {/* Editorial Header */}
            <header className="flex flex-col gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
              <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-md">
                {article.badge && (
                  <>
                    <span className="uppercase text-light-secondary font-semibold">
                      {article.badge}
                    </span>
                    <span aria-hidden="true" className="text-light-outline-variant">
                      /
                    </span>
                  </>
                )}
                <span className="uppercase text-light-primary font-semibold">
                  {article.kicker}
                </span>
                <span aria-hidden="true" className="text-light-outline-variant">
                  ·
                </span>
                <span className="text-light-on-surface-variant tabular-nums">
                  {article.publishedDate}
                </span>
                <span aria-hidden="true" className="text-light-outline-variant">
                  ·
                </span>
                <span className="text-light-on-surface-variant tabular-nums">
                  {article.readTime}
                </span>
              </div>

              <h1 className="font-headline text-display-md-mobile lg:text-display-lg text-light-on-surface text-balance">
                {article.title}
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                {article.deck}
              </p>

              {/* Author Row */}
              <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <div className="w-10 h-10 rounded-full bg-light-surface-container border border-light-outline-variant flex items-center justify-center font-label text-label-md text-light-primary shrink-0">
                    {article.authorInitials}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body text-label-lg text-light-on-surface">
                      {article.author}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {article.authorRole}
                    </span>
                  </div>
                </div>
              </div>
            </header>

            {/* Hugging Face Model / Research Artifact Strip */}
            {article.hfMeta && (
              <section
                aria-label="Hugging Face artifact metadata"
                className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                  <span className="font-label text-label-md uppercase text-light-primary font-semibold">
                    MODEL &amp; PAPER ARTIFACT CARD
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {article.hfMeta.repoUrlLabel}
                  </span>
                </div>
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      Artifact
                    </dt>
                    <dd className="font-label text-body-sm text-light-on-surface break-words">
                      {article.hfMeta.modelId}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      Scale
                    </dt>
                    <dd className="font-label text-body-sm text-light-on-surface tabular-nums">
                      {article.hfMeta.parameters}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      Context
                    </dt>
                    <dd className="font-label text-body-sm text-light-on-surface tabular-nums">
                      {article.hfMeta.contextLength}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      License / Paper
                    </dt>
                    <dd className="font-label text-body-sm text-light-on-surface">
                      {article.hfMeta.license} · {article.hfMeta.paperId}
                    </dd>
                  </div>
                </dl>
              </section>
            )}

            {/* Analytics Vidhya Tutorial Overview Box */}
            {article.avMeta && (
              <section
                aria-label="Tutorial prerequisites and objectives"
                className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md uppercase text-light-tertiary font-semibold">
                    LEARNING OBJECTIVES ({article.avMeta.difficulty})
                  </span>
                  <ul className="list-disc pl-gutter-md flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface">
                    {article.avMeta.learningObjectives.map((obj, idx) => (
                      <li key={idx}>{obj}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md uppercase text-light-on-surface-variant font-semibold">
                    PREREQUISITES &amp; PYTHON STACK
                  </span>
                  <ul className="list-disc pl-gutter-md flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
                    {article.avMeta.prerequisites.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                  <div className="pt-gutter-xs font-label text-label-sm text-light-primary">
                    Packages: {article.avMeta.stack.join(' · ')}
                  </div>
                </div>
              </section>
            )}

            {/* Featured Photography / Illustration */}
            {article.imageUrl && (
              <figure className="flex flex-col gap-gutter-xs">
                <div className="aspect-video w-full rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container">
                  <ResilientImage
                    src={article.imageUrl}
                    alt={article.imageAlt || article.title}
                    fallbackTitle={article.title}
                  />
                </div>
                {(article.imageCaption || article.imageCredit) && (
                  <figcaption className="flex flex-wrap items-baseline justify-between gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                    <span>{article.imageCaption}</span>
                    {article.imageCredit && (
                      <span className="font-label text-label-sm uppercase">
                        Image Credits: {article.imageCredit}
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Executive Summary / Key Takeaways */}
            <aside className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-primary">
                KEY TAKEAWAYS
              </span>
              <ul className="flex flex-col gap-gutter-xs list-disc pl-gutter-lg font-body text-body-md text-light-on-surface">
                {article.keyTakeaways.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </aside>

            {/* Lead Prose with Editorial Drop Cap */}
            <div className="flex flex-col gap-gutter-md max-w-prose">
              {article.leadParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`font-body text-body-lg text-light-on-surface leading-relaxed ${
                    idx === 0
                      ? 'first-letter:text-5xl first-letter:font-headline first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-light-primary'
                      : ''
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Article Sections */}
            <div className="flex flex-col gap-gutter-xl max-w-prose">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 flex flex-col gap-gutter-md"
                >
                  <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="font-body text-body-lg text-light-on-surface leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}

                  {section.pullQuote && (
                    <blockquote className="my-gutter-sm py-gutter-md border-y border-light-outline-variant px-gutter-md flex flex-col gap-gutter-xs text-center">
                      <p className="font-headline italic text-headline-md text-light-on-surface">
                        &ldquo;{section.pullQuote.quote}&rdquo;
                      </p>
                      {section.pullQuote.attribution && (
                        <footer className="font-label text-label-sm uppercase text-light-on-surface-variant">
                          — {section.pullQuote.attribution}
                        </footer>
                      )}
                    </blockquote>
                  )}

                  {section.callout && (
                    <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md uppercase text-light-secondary">
                        {section.callout.title}
                      </span>
                      <p className="font-body text-body-md text-light-on-surface">
                        {section.callout.body}
                      </p>
                    </div>
                  )}

                  {section.codeSnippet && (
                    <div className="rounded border border-light-outline-variant overflow-hidden bg-light-inverse-surface text-light-inverse-on-surface">
                      <div className="px-gutter-md py-gutter-xs border-b border-light-outline flex items-center justify-between gap-gutter-sm">
                        <span className="font-label text-label-md text-light-inverse-primary tabular-nums">
                          {section.codeSnippet.cellNumber
                            ? `In [${section.codeSnippet.cellNumber}]: `
                            : ''}
                          {section.codeSnippet.filename} · {section.codeSnippet.language}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              section.codeSnippet!.filename,
                              section.codeSnippet!.code
                            )
                          }
                          className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase px-gutter-sm py-gutter-xs rounded border border-light-outline hover:bg-light-on-surface/30 transition-colors"
                        >
                          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                            {copiedId === section.codeSnippet.filename ? 'check' : 'content_copy'}
                          </span>
                          <span>
                            {copiedId === section.codeSnippet.filename ? 'Copied' : 'Copy'}
                          </span>
                        </button>
                      </div>
                      <pre className="p-gutter-md overflow-x-auto font-label text-body-sm leading-relaxed">
                        <code>{section.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Optional Benchmark Table */}
            {article.benchmarkTable && article.benchmarkTable.length > 0 && (
              <section className="flex flex-col gap-gutter-sm pt-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Open-Weight Reasoning Throughput &amp; Accuracy Snapshot
                </h2>
                <div className="overflow-x-auto rounded border border-light-outline-variant">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-sm uppercase text-light-on-surface-variant">
                        <th className="p-gutter-sm">Model</th>
                        <th className="p-gutter-sm">License</th>
                        <th className="p-gutter-sm">KV Footprint</th>
                        <th className="p-gutter-sm">Decode</th>
                        <th className="p-gutter-sm">GPQA Diamond</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant font-body text-body-sm tabular-nums">
                      {article.benchmarkTable.map((row) => (
                        <tr key={row.model} className="bg-light-surface-container-lowest">
                          <td className="p-gutter-sm font-semibold text-light-on-surface">
                            {row.model}
                          </td>
                          <td className="p-gutter-sm text-light-on-surface-variant">
                            {row.weights}
                          </td>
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
              </section>
            )}

            {/* Hugging Face BibTeX Citation Block */}
            {article.hfMeta?.bibtex && (
              <section className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm max-w-prose">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md uppercase text-light-on-surface">
                    CITE THIS ARTICLE (BIBTEX)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyText('bibtex', article.hfMeta!.bibtex)}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-light-primary hover:underline"
                  >
                    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                      {copiedId === 'bibtex' ? 'check' : 'content_copy'}
                    </span>
                    <span>{copiedId === 'bibtex' ? 'Copied BibTeX' : 'Copy BibTeX'}</span>
                  </button>
                </div>
                <pre className="font-label text-body-sm text-light-on-surface-variant overflow-x-auto">
                  <code>{article.hfMeta.bibtex}</code>
                </pre>
              </section>
            )}

            {/* TechCrunch-Style Author Bio Box */}
            <aside className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col sm:flex-row items-start gap-gutter-md max-w-prose">
              <div className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-lg shrink-0">
                {article.authorInitials}
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex flex-wrap items-baseline gap-gutter-sm">
                  <span className="font-headline text-headline-sm text-light-on-surface">
                    {article.author}
                  </span>
                  <span className="font-label text-label-sm uppercase text-light-primary">
                    {article.authorRole}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {article.authorBio}
                </p>
              </div>
            </aside>

            {/* Related Stories */}
            {relatedArticles.length > 0 && (
              <footer className="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-md">
                <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                  RELATED STORIES &amp; GUIDES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {relatedArticles.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectArticle(rel)}
                      className="text-left p-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low hover:border-light-primary transition-colors flex flex-col gap-gutter-xs"
                    >
                      <span className="font-label text-label-sm uppercase text-light-primary">
                        {rel.kicker} · {rel.readTime}
                      </span>
                      <span className="font-headline text-headline-sm text-light-on-surface">
                        {rel.title}
                      </span>
                    </button>
                  ))}
                </div>
              </footer>
            )}
          </article>

          {/* Right Sticky Sidebar: HF Table of Contents + TechCrunch Trending Feed (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
            {/* On This Page (Table of Contents) */}
            {article.sections.length > 0 && (
              <nav
                aria-label="On this page"
                className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-label text-label-md uppercase text-light-primary">
                  ON THIS PAGE
                </span>
                <ol className="flex flex-col gap-gutter-xs">
                  {article.sections.map((sec, idx) => (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => jumpToSection(sec.id)}
                        className="text-left font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors flex items-baseline gap-gutter-xs"
                      >
                        <span className="font-label text-label-sm tabular-nums text-light-primary">
                          0{idx + 1}.
                        </span>
                        <span>{sec.heading}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* TechCrunch-style Latest in AI Feed */}
            <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Latest in AI
                </h2>
                <span className="font-label text-label-sm uppercase text-light-secondary">
                  NEWSWIRE
                </span>
              </div>

              <ol className="flex flex-col divide-y divide-light-outline-variant">
                {trendingSidebar.map((item, idx) => (
                  <li key={item.id} className="py-gutter-sm first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onSelectArticle(item)}
                      className="w-full text-left flex items-start gap-gutter-sm group"
                    >
                      <span className="font-label text-label-md text-light-primary tabular-nums shrink-0 pt-0.5">
                        0{idx + 1}
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors text-balance">
                          {item.title}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                          {item.kicker} · {item.readTime}
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {/* Inline Daily Briefing CTA */}
            <div className="rounded-md border border-light-outline-variant bg-light-surface-container p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-light-primary">
                NEURALSCOPE DISPATCH
              </span>
              <p className="font-headline text-headline-sm text-light-on-surface">
                Get daily AI engineering &amp; venture briefings at 8:00 AM PT.
              </p>
              <button
                type="button"
                onClick={onSubscribeClick}
                className="w-full px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors"
              >
                Subscribe Free
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
