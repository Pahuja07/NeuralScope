'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_ARTICLES,
  AI_TOOLS_DIRECTORY,
  EditorialArticle,
  LEARNING_TRACKS,
  LearningTrack,
} from '../data/editorialData';

export type NavSectionId =
  | 'home'
  | 'ai'
  | 'machine-learning'
  | 'generative-ai'
  | 'ai-tools'
  | 'technology'
  | 'tutorials'
  | 'about';

interface NavItem {
  id: NavSectionId;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'ai', label: 'AI', href: '#ai' },
  { id: 'machine-learning', label: 'Machine Learning', href: '#machine-learning' },
  { id: 'generative-ai', label: 'Generative AI', href: '#generative-ai' },
  { id: 'ai-tools', label: 'AI Tools', href: '#ai-tools' },
  { id: 'technology', label: 'Technology', href: '#technology' },
  { id: 'tutorials', label: 'Tutorials', href: '#tutorials' },
  { id: 'about', label: 'About', href: '#about' },
];

interface HeaderNavProps {
  activeSection: NavSectionId;
  isReadingArticle: boolean;
  savedCount: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (sectionId: NavSectionId) => void;
  onOpenArticle: (article: EditorialArticle) => void;
  onOpenTrack: (track: LearningTrack) => void;
  onOpenToolsModal: (categoryFilter?: 'all' | 'writing' | 'coding' | 'productivity') => void;
  onOpenBenchmarks: () => void;
  onOpenSavedDrawer: () => void;
  onSubscribeClick: () => void;
}

export function HeaderNav({
  activeSection,
  isReadingArticle,
  savedCount,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenArticle,
  onOpenTrack,
  onOpenToolsModal,
  onOpenBenchmarks,
  onOpenSavedDrawer,
  onSubscribeClick,
}: HeaderNavProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen && !searchOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen, searchOpen]);

  const toggleSearch = () => {
    const next = !searchOpen;
    setSearchOpen(next);
    if (next) {
      setMobileMenuOpen(false);
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  };

  const toggleMobileMenu = () => {
    const next = !mobileMenuOpen;
    setMobileMenuOpen(next);
    if (next) {
      setSearchOpen(false);
    }
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        articles: ALL_ARTICLES.slice(0, 4),
        tracks: LEARNING_TRACKS.slice(0, 2),
        tools: AI_TOOLS_DIRECTORY.slice(0, 2),
        isDefault: true,
      };
    }

    const articles = ALL_ARTICLES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.deck.toLowerCase().includes(q) ||
        item.kicker.toLowerCase().includes(q) ||
        (item.tags && item.tags.toLowerCase().includes(q)) ||
        item.author.toLowerCase().includes(q)
    );

    const tracks = LEARNING_TRACKS.filter(
      (track) =>
        track.title.toLowerCase().includes(q) ||
        track.description.toLowerCase().includes(q) ||
        track.kicker.toLowerCase().includes(q)
    );

    const tools = AI_TOOLS_DIRECTORY.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.bestFor.toLowerCase().includes(q)
    );

    return { articles, tracks, tools, isDefault: false };
  }, [searchQuery]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: NavSectionId) => {
    e.preventDefault();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Verge-Style Editorial Utility Bar */}
      <div className="bg-light-inverse-surface text-light-inverse-on-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xs flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={onOpenBenchmarks}
            className="flex items-center gap-gutter-sm text-left hover:text-light-inverse-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-inverse-primary rounded-sm min-w-0"
          >
            <span className="font-label text-label-md uppercase tracking-wider text-light-primary font-semibold shrink-0">
              SPECIAL REPORT
            </span>
            <span aria-hidden="true" className="text-light-outline shrink-0">
              /
            </span>
            <span className="font-label text-label-md uppercase tracking-wider truncate">
              NEURALIPS &amp; OPEN-WEIGHT BENCHMARKS 2026
            </span>
          </button>

          <div className="hidden sm:flex items-center gap-gutter-md font-label text-label-md tabular-nums shrink-0">
            <span className="whitespace-nowrap">DEC 2, 2026</span>
            <span aria-hidden="true" className="text-light-outline">
              ·
            </span>
            <button
              type="button"
              onClick={onSubscribeClick}
              className="hover:text-light-inverse-primary transition-colors duration-state-change whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-inverse-primary rounded-sm"
            >
              DAILY BRIEFING
            </button>
          </div>
        </div>
      </div>

      {/* Primary Verge-Style Sticky Masthead & Section Nav */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 bg-light-surface-container-lowest/95 dark:bg-[#05060B]/95 backdrop-blur-md border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin relative">
          <div className="flex items-center justify-between gap-gutter-sm sm:gap-gutter-lg py-gutter-sm">
            {/* Brand Zone: Theme-adaptive NeuralScope logo lockup */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              aria-label="NeuralScope Home"
              className="flex items-center shrink-0 overflow-hidden h-10 w-32 sm:h-12 sm:w-36 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
            >
              <img
                src="/assets/images/neuralscope_logo_light_1796275500788.jpg"
                alt="NeuralScope — Explore, Learn, Innovate"
                className="w-full h-full object-cover object-center mix-blend-multiply dark:hidden"
              />
              <img
                src="/assets/aistudio/image_55df1522.png"
                alt="NeuralScope — Explore, Learn, Innovate"
                className="hidden dark:block w-full h-full object-cover object-center mix-blend-lighten"
              />
            </a>

            {/* Primary Navigation Links */}
            <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-gutter-md">
              {NAV_ITEMS.map((item) => {
                const isActive = !isReadingArticle && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`py-gutter-xs font-body text-label-lg whitespace-nowrap shrink-0 border-b-2 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                      isActive
                        ? 'text-light-primary border-light-primary'
                        : 'text-light-on-surface border-transparent hover:text-light-primary hover:border-light-outline-variant'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Header Actions */}
            <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
              {savedCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenSavedDrawer}
                  aria-label={`Saved reading list (${savedCount})`}
                  className="hidden md:inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md whitespace-nowrap tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    bookmark
                  </span>
                  <span>{savedCount}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {theme === 'dark' ? 'light_mode' : 'dark_mode'}
                </span>
              </button>

              <button
                id="search-toggle-btn"
                type="button"
                aria-label="Search articles"
                aria-expanded={searchOpen}
                onClick={toggleSearch}
                className={`inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-full border transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  searchOpen
                    ? 'border-light-primary bg-light-surface-container-low text-light-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {searchOpen ? 'close' : 'search'}
                </span>
              </button>

              <button
                type="button"
                onClick={onSubscribeClick}
                className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
              >
                Subscribe Free
              </button>

              <button
                id="mobile-menu-btn"
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={toggleMobileMenu}
                className={`xl:hidden inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded border transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  mobileMenuOpen
                    ? 'border-light-primary bg-light-surface-container-low text-light-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {mobileMenuOpen ? 'close' : 'menu'}
                </span>
              </button>
            </div>
          </div>

          {/* Expandable Search Drawer */}
          {searchOpen && (
            <div id="search-bar-panel" className="pb-gutter-md border-t border-light-outline-variant pt-gutter-md">
              <div className="max-w-3xl flex flex-col gap-gutter-md">
                <div className="flex items-end gap-gutter-sm">
                  <label className="flex-1 flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-light-on-surface">
                      Search stories, papers &amp; tutorials
                    </span>
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md"
                      >
                        search
                      </span>
                      <input
                        ref={searchInputRef}
                        id="site-search-input"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search LLMs, Transformers v5, XGBoost, RAG, HBM4..."
                        className="w-full min-h-[44px] rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                      />
                    </div>
                  </label>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm max-h-[55vh] sm:max-h-80 overflow-y-auto">
                  <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                    {searchResults.isDefault
                      ? 'POPULAR IN NEWSROOM'
                      : `${
                          searchResults.articles.length +
                          searchResults.tracks.length +
                          searchResults.tools.length
                        } RESULTS FOR "${searchQuery.trim().toUpperCase()}"`}
                  </span>

                  {searchResults.articles.length === 0 &&
                  searchResults.tracks.length === 0 &&
                  searchResults.tools.length === 0 ? (
                    <p className="font-body text-body-md text-light-on-surface-variant py-gutter-sm">
                      No matching stories, learning tracks, or AI tools found.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
                      {searchResults.articles.map((article) => (
                        <button
                          key={article.id}
                          type="button"
                          onClick={() => {
                            onOpenArticle(article);
                            setSearchOpen(false);
                          }}
                          className="text-left p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary transition-colors duration-state-change flex flex-col gap-gutter-xs"
                        >
                          <span className="font-label text-label-sm uppercase text-light-primary">
                            {article.kicker} · {article.readTime}
                          </span>
                          <span className="font-headline text-title-md text-light-on-surface line-clamp-2">
                            {article.title}
                          </span>
                        </button>
                      ))}

                      {searchResults.tracks.map((track) => (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => {
                            onOpenTrack(track);
                            setSearchOpen(false);
                          }}
                          className="text-left p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary transition-colors duration-state-change flex flex-col gap-gutter-xs"
                        >
                          <span className="font-label text-label-sm uppercase text-light-tertiary">
                            LEARNING TRACK · {track.guideCountLabel}
                          </span>
                          <span className="font-headline text-title-md text-light-on-surface">
                            {track.title}
                          </span>
                        </button>
                      ))}

                      {searchResults.tools.map((tool) => (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => {
                            onOpenToolsModal(tool.categoryId);
                            setSearchOpen(false);
                          }}
                          className="text-left p-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary transition-colors duration-state-change flex flex-col gap-gutter-xs"
                        >
                          <span className="font-label text-label-sm uppercase text-light-secondary">
                            {tool.categoryLabel} · {tool.pricing}
                          </span>
                          <span className="font-headline text-title-md text-light-on-surface">
                            {tool.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Compact Mobile & Tablet Dropdown Menu */}
          {mobileMenuOpen && (
            <nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              className="xl:hidden absolute right-gutter-md lg:right-page-margin top-[calc(100%+6px)] z-50 w-60 rounded-md border border-light-outline-variant bg-light-surface-container-lowest shadow-xl max-h-[70vh] overflow-y-auto"
            >
              <div className="p-gutter-sm flex flex-col gap-gutter-xs">
                {NAV_ITEMS.map((item) => {
                  const isActive = !isReadingArticle && activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`px-gutter-md py-gutter-sm rounded-sm font-body text-body-md transition-colors ${
                        isActive
                          ? 'text-light-primary bg-light-surface-container-low font-semibold'
                          : 'text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}

                {savedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenSavedDrawer();
                    }}
                    className="mt-gutter-xs pt-gutter-xs border-t border-light-outline-variant px-gutter-md py-gutter-sm rounded-sm flex items-center justify-between font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low tabular-nums"
                  >
                    <span>Saved ({savedCount})</span>
                    <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                      bookmark
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSubscribeClick();
                  }}
                  className="sm:hidden mt-gutter-xs w-full px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container transition-colors"
                >
                  Subscribe Free
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
