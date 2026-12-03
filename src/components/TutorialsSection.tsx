'use client';

import { useState } from 'react';
import { EditorialArticle, TUTORIAL_ARTICLES } from '../data/editorialData';
import { ResilientImage } from './ResilientImage';

export type TutorialTopicFilter =
  | 'all'
  | 'data-science'
  | 'machine-learning'
  | 'genai'
  | 'mlops';

export type DifficultyFilter = 'all' | 'Beginner' | 'Intermediate' | 'Advanced';

interface TutorialsSectionProps {
  selectedTopic: TutorialTopicFilter;
  onSelectTopic: (topic: TutorialTopicFilter) => void;
  onOpenArticle: (article: EditorialArticle) => void;
}

const FILTER_OPTIONS: { id: TutorialTopicFilter; label: string; icon?: string }[] = [
  { id: 'all', label: 'All Tutorials' },
  { id: 'data-science', label: 'Data Science' },
  { id: 'machine-learning', label: 'Machine Learning' },
  { id: 'genai', label: 'GenAI & LLMs', icon: 'auto_awesome' },
  { id: 'mlops', label: 'MLOps & Evals' },
];

const DIFFICULTY_OPTIONS: DifficultyFilter[] = [
  'all',
  'Beginner',
  'Intermediate',
  'Advanced',
];

export function TutorialsSection({
  selectedTopic,
  onSelectTopic,
  onOpenArticle,
}: TutorialsSectionProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyFilter>('all');

  const matchesFilters = (item: EditorialArticle) => {
    const topicMatch = selectedTopic === 'all' || item.topicFilter === selectedTopic;
    const difficultyMatch =
      selectedDifficulty === 'all' || item.avMeta?.difficulty === selectedDifficulty;
    return topicMatch && difficultyMatch;
  };

  const featuredTutorials = TUTORIAL_ARTICLES.filter(
    (item) => item.featured && matchesFilters(item)
  );
  const compactTutorials = TUTORIAL_ARTICLES.filter(
    (item) => !item.featured && matchesFilters(item)
  );
  const totalMatches = featuredTutorials.length + compactTutorials.length;

  return (
    <section
      id="tutorials"
      className="bg-light-surface-container-low border-b border-light-outline-variant py-section"
    >
      <div id="machine-learning" className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="flex flex-col gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-light-tertiary text-title-md"
                  aria-hidden="true"
                >
                  analytics
                </span>
                <span className="font-label text-label-md uppercase text-light-tertiary">
                  ANALYTICS VIDHYA LEARNING TRACKS
                </span>
              </div>
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
                AI, ML &amp; Data Science Tutorials
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Code-first engineering guides with prerequisites, runnable Python notebooks, and
                production benchmarks across tabular ML, data engineering, GenAI, and MLOps.
              </p>
            </div>

            {/* Difficulty Segmented Filter */}
            <div className="flex flex-col gap-gutter-xs shrink-0">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                DIFFICULTY LEVEL
              </span>
              <div
                role="group"
                aria-label="Filter tutorials by difficulty"
                className="inline-flex flex-wrap items-center gap-gutter-xs p-1 rounded border border-light-outline-variant bg-light-surface-container-lowest"
              >
                {DIFFICULTY_OPTIONS.map((level) => {
                  const active = selectedDifficulty === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedDifficulty(level)}
                      className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-light-tertiary text-light-on-tertiary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {level === 'all' ? 'All Levels' : level}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div
            id="tutorial-filters"
            className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant"
          >
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filter tutorials by topic"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = selectedTopic === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectTopic(option.id)}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
                    }`}
                  >
                    {option.icon && (
                      <span
                        className={`material-symbols-outlined text-body-md ${
                          isActive ? 'text-light-on-primary' : 'text-light-primary'
                        }`}
                        aria-hidden="true"
                      >
                        {option.icon}
                      </span>
                    )}
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-label text-label-sm uppercase text-light-on-surface-variant tabular-nums">
              SHOWING {totalMatches} {totalMatches === 1 ? 'GUIDE' : 'GUIDES'}
            </span>
          </div>
        </div>

        {/* Empty State */}
        {totalMatches === 0 && (
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <p className="font-body text-body-lg text-light-on-surface-variant">
              No tutorials match the current topic and difficulty filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectTopic('all');
                setSelectedDifficulty('all');
              }}
              className="px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors"
            >
              Reset Tutorial Filters
            </button>
          </div>
        )}

        {/* Featured Visual AI/ML & Data Science Tutorial Pair */}
        {featuredTutorials.length > 0 && (
          <div
            className={`grid grid-cols-1 ${
              featuredTutorials.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
            } gap-gutter-lg mb-gutter-lg items-stretch`}
          >
            {featuredTutorials.map((tutorial) => (
              <article
                key={tutorial.id}
                className="h-full flex flex-col rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onOpenArticle(tutorial)}
                  className="aspect-video w-full bg-light-surface-container overflow-hidden block text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <ResilientImage
                    src={tutorial.imageUrl || ''}
                    alt={tutorial.imageAlt || tutorial.title}
                    fallbackTitle={tutorial.title}
                    fallbackIcon="code"
                    className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-surface-enter ease-surface-enter"
                  />
                </button>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <header className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-md uppercase text-light-tertiary">
                        {tutorial.kicker}
                      </span>
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums shrink-0">
                        {tutorial.readTime}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-lg text-light-on-surface text-balance">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(tutorial)}
                        className="text-left hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                      >
                        {tutorial.title}
                      </button>
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {tutorial.deck}
                  </p>
                  <div className="font-label text-label-sm text-light-on-surface-variant">
                    By {tutorial.author} · {tutorial.avMeta?.stack.slice(0, 3).join(' · ')}
                  </div>
                  <footer className="mt-auto pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      {tutorial.tags}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(tutorial)}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                    >
                      <span>Read Tutorial</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Compact Data Science & ML Tutorial Action Cards Grid */}
        {compactTutorials.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {compactTutorials.map((tutorial) => (
              <article
                key={tutorial.id}
                className="h-full flex flex-col rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg gap-gutter-md"
              >
                <header className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-md uppercase text-light-tertiary">
                      {tutorial.kicker}
                    </span>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums shrink-0">
                      {tutorial.readTime}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(tutorial)}
                      className="text-left hover:text-light-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                    >
                      {tutorial.title}
                    </button>
                  </h3>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {tutorial.deck}
                </p>
                <footer className="mt-auto pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    {tutorial.tags}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(tutorial)}
                    className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                  >
                    <span>Read Tutorial</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
