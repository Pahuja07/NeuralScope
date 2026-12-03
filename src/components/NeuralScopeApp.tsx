'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AIToolCategoryCard,
  ALL_ARTICLES,
  EditorialArticle,
  LearningTrack,
} from '../data/editorialData';
import { AIToolsSection } from './AIToolsSection';
import { ArticleReaderView } from './ArticleReaderView';
import { FooterModalTopic, FooterSection } from './FooterSection';
import { HeaderNav, NavSectionId } from './HeaderNav';
import { HeroNewsroom } from './HeroNewsroom';
import {
  InfoAndBenchmarksModal,
  UtilityModalState,
} from './InfoAndBenchmarksModal';
import { LearningTracksSection } from './LearningTracksSection';
import { SavedArticlesModal } from './SavedArticlesModal';
import { TechAndNewsletterSection } from './TechAndNewsletterSection';
import { ToolsDirectoryModal } from './ToolsDirectoryModal';
import { TrackSyllabusModal } from './TrackSyllabusModal';
import {
  TutorialsSection,
  TutorialTopicFilter,
} from './TutorialsSection';

interface NeuralScopeAppProps {
  initialArticleId?: string | null;
}

export function NeuralScopeApp({ initialArticleId = null }: NeuralScopeAppProps) {
  const router = useRouter();

  const initialArticle = initialArticleId
    ? ALL_ARTICLES.find((a) => a.id === initialArticleId) ?? null
    : null;

  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [selectedTopic, setSelectedTopic] = useState<TutorialTopicFilter>('all');
  const [activeArticle, setActiveArticle] = useState<EditorialArticle | null>(initialArticle);
  const [activeTrack, setActiveTrack] = useState<LearningTrack | null>(null);
  const [toolsModalOpen, setToolsModalOpen] = useState(false);
  const [toolsCategory, setToolsCategory] = useState<AIToolCategoryCard['id'] | 'all'>('all');
  const [utilityModalState, setUtilityModalState] = useState<UtilityModalState>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const [completedGuideIds, setCompletedGuideIds] = useState<string[]>([]);
  const [savedArticleIds, setSavedArticleIds] = useState<string[]>([]);

  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const resolved = initialArticleId
      ? ALL_ARTICLES.find((a) => a.id === initialArticleId) ?? null
      : null;
    setActiveArticle(resolved);
  }, [initialArticleId]);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('neuralscope_theme');
      const nextTheme = savedTheme === 'light' ? 'light' : 'dark';
      setTheme(nextTheme);
      document.documentElement.classList.toggle('dark', nextTheme === 'dark');

      const savedGuides = localStorage.getItem('neuralscope_completed_guides');
      if (savedGuides) setCompletedGuideIds(JSON.parse(savedGuides) as string[]);

      const savedArticles = localStorage.getItem('neuralscope_saved_articles');
      if (savedArticles) setSavedArticleIds(JSON.parse(savedArticles) as string[]);
    } catch {
      // ignore storage failure
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('neuralscope_theme', next);
      } catch {
        // ignore storage failure
      }
      return next;
    });
  }, []);

  const handleOpenArticle = useCallback(
    (article: EditorialArticle) => {
      setActiveArticle(article);
      router.push(`/articles/${article.id}`);
    },
    [router]
  );

  const handleBackToFrontPage = useCallback(() => {
    setActiveArticle(null);
    router.push('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [router]);

  const handleNavigate = useCallback(
    (sectionId: NavSectionId) => {
      const wasReading = Boolean(activeArticle);
      setActiveArticle(null);
      setActiveSection(sectionId);
      if (sectionId === 'machine-learning') {
        setSelectedTopic('machine-learning');
      } else if (sectionId === 'tutorials') {
        setSelectedTopic('all');
      }

      if (wasReading) {
        router.push(sectionId === 'home' ? '/' : `/#${sectionId}`);
      }

      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, wasReading ? 150 : 40);
    },
    [activeArticle, router]
  );

  const handleSubscribeClick = useCallback(() => {
    const wasReading = Boolean(activeArticle);
    setActiveArticle(null);
    if (wasReading) {
      router.push('/#newsletter');
    }
    setTimeout(() => {
      const newsletterEl = document.getElementById('newsletter');
      if (newsletterEl) {
        newsletterEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      setTimeout(() => {
        emailInputRef.current?.focus();
      }, 280);
    }, wasReading ? 180 : 40);
  }, [activeArticle, router]);

  const handleExploreAllGuides = useCallback(() => {
    setSelectedTopic('all');
    const tutorialsEl = document.getElementById('tutorials');
    if (tutorialsEl) {
      tutorialsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleGuideComplete = useCallback((guideId: string) => {
    setCompletedGuideIds((prev) => {
      const next = prev.includes(guideId)
        ? prev.filter((id) => id !== guideId)
        : [...prev, guideId];
      try {
        localStorage.setItem('neuralscope_completed_guides', JSON.stringify(next));
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  }, []);

  const handleToggleBookmark = useCallback((articleId: string) => {
    setSavedArticleIds((prev) => {
      const next = prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId];
      try {
        localStorage.setItem('neuralscope_saved_articles', JSON.stringify(next));
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  }, []);

  const handleOpenToolsModal = useCallback(
    (category: AIToolCategoryCard['id'] | 'all' = 'all') => {
      setToolsCategory(category);
      setToolsModalOpen(true);
    },
    []
  );

  const handleOpenFooterTopic = useCallback((topic: FooterModalTopic) => {
    setUtilityModalState({ kind: 'footer', topic });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <HeaderNav
        activeSection={activeSection}
        isReadingArticle={Boolean(activeArticle)}
        savedCount={savedArticleIds.length}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
        onOpenArticle={handleOpenArticle}
        onOpenTrack={setActiveTrack}
        onOpenToolsModal={(cat) => handleOpenToolsModal(cat ?? 'all')}
        onOpenBenchmarks={() => setUtilityModalState({ kind: 'benchmarks' })}
        onOpenSavedDrawer={() => setSavedDrawerOpen(true)}
        onSubscribeClick={handleSubscribeClick}
      />

      <main id="home" className="flex-1">
        {activeArticle ? (
          <ArticleReaderView
            article={activeArticle}
            isBookmarked={savedArticleIds.includes(activeArticle.id)}
            onToggleBookmark={handleToggleBookmark}
            onBack={handleBackToFrontPage}
            onSelectArticle={handleOpenArticle}
            onSubscribeClick={handleSubscribeClick}
          />
        ) : (
          <>
            <HeroNewsroom onOpenArticle={handleOpenArticle} />

            <LearningTracksSection
              onOpenTrack={setActiveTrack}
              onExploreAllGuides={handleExploreAllGuides}
              completedGuideIds={completedGuideIds}
            />

            <AIToolsSection
              onOpenToolsModal={(catId) => handleOpenToolsModal(catId)}
              onBrowseDirectory={() => handleOpenToolsModal('all')}
            />

            <TutorialsSection
              selectedTopic={selectedTopic}
              onSelectTopic={setSelectedTopic}
              onOpenArticle={handleOpenArticle}
            />

            <TechAndNewsletterSection
              onOpenArticle={handleOpenArticle}
              emailInputRef={emailInputRef}
            />
          </>
        )}
      </main>

      <FooterSection
        onNavigate={handleNavigate}
        onOpenBenchmarks={() => setUtilityModalState({ kind: 'benchmarks' })}
        onOpenFooterTopic={handleOpenFooterTopic}
        onSubscribeClick={handleSubscribeClick}
      />

      {/* Interactive Modals */}
      <TrackSyllabusModal
        track={activeTrack}
        completedGuideIds={completedGuideIds}
        onToggleGuideComplete={handleToggleGuideComplete}
        onSelectTrack={(t) => setActiveTrack(t)}
        onClose={() => setActiveTrack(null)}
      />

      <ToolsDirectoryModal
        isOpen={toolsModalOpen}
        initialCategory={toolsCategory}
        onClose={() => setToolsModalOpen(false)}
      />

      <SavedArticlesModal
        isOpen={savedDrawerOpen}
        savedIds={savedArticleIds}
        onClose={() => setSavedDrawerOpen(false)}
        onOpenArticle={handleOpenArticle}
        onRemoveBookmark={handleToggleBookmark}
      />

      <InfoAndBenchmarksModal
        modalState={utilityModalState}
        onClose={() => setUtilityModalState(null)}
        onOpenArticle={handleOpenArticle}
      />
    </div>
  );
}
