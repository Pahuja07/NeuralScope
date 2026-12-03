'use client';

import { NavSectionId } from './HeaderNav';

export type FooterModalTopic = 'standards' | 'contact' | 'rss';

interface FooterSectionProps {
  onNavigate: (sectionId: NavSectionId) => void;
  onOpenBenchmarks: () => void;
  onOpenFooterTopic: (topic: FooterModalTopic) => void;
  onSubscribeClick: () => void;
}

export function FooterSection({
  onNavigate,
  onOpenBenchmarks,
  onOpenFooterTopic,
  onSubscribeClick,
}: FooterSectionProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, id: NavSectionId) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer
      id="about"
      className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-outline">
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <div className="overflow-hidden h-14 w-44">
              <img
                src="/assets/aistudio/image_55df1522.png"
                alt="NeuralScope — Explore, Learn, Innovate"
                className="w-full h-full object-cover object-center mix-blend-lighten"
              />
            </div>
            <p className="font-body text-body-md text-[#A5B0CB] max-w-prose text-pretty">
              Independent journalism, benchmark analysis, and hands-on machine learning tutorials
              for the AI engineering community and curious tech readers.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-inverse-primary">
                SECTIONS
              </span>
              <a
                href="#home"
                onClick={(e) => handleLink(e, 'home')}
                className="font-body text-body-sm hover:underline"
              >
                Home
              </a>
              <a
                href="#ai"
                onClick={(e) => handleLink(e, 'ai')}
                className="font-body text-body-sm hover:underline"
              >
                AI
              </a>
              <a
                href="#machine-learning"
                onClick={(e) => handleLink(e, 'machine-learning')}
                className="font-body text-body-sm hover:underline"
              >
                Machine Learning
              </a>
              <a
                href="#generative-ai"
                onClick={(e) => handleLink(e, 'generative-ai')}
                className="font-body text-body-sm hover:underline"
              >
                Generative AI
              </a>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-inverse-primary">
                EXPLORE
              </span>
              <a
                href="#ai-tools"
                onClick={(e) => handleLink(e, 'ai-tools')}
                className="font-body text-body-sm hover:underline"
              >
                AI Tools
              </a>
              <a
                href="#technology"
                onClick={(e) => handleLink(e, 'technology')}
                className="font-body text-body-sm hover:underline"
              >
                Technology
              </a>
              <a
                href="#tutorials"
                onClick={(e) => handleLink(e, 'tutorials')}
                className="font-body text-body-sm hover:underline"
              >
                Tutorials
              </a>
              <a
                href="#about"
                onClick={(e) => handleLink(e, 'about')}
                className="font-body text-body-sm hover:underline"
              >
                About
              </a>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-inverse-primary">
                RESOURCES
              </span>
              <a
                href="#tutorials"
                onClick={(e) => handleLink(e, 'tutorials')}
                className="font-body text-body-sm hover:underline"
              >
                Data Science Guides
              </a>
              <button
                type="button"
                onClick={onSubscribeClick}
                className="text-left font-body text-body-sm hover:underline"
              >
                Daily Dispatch
              </button>
              <button
                type="button"
                onClick={onOpenBenchmarks}
                className="text-left font-body text-body-sm hover:underline"
              >
                Model Benchmarks
              </button>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-light-inverse-primary">
                PUBLICATION
              </span>
              <button
                type="button"
                onClick={() => onOpenFooterTopic('standards')}
                className="text-left font-body text-body-sm hover:underline"
              >
                Editorial Standards
              </button>
              <button
                type="button"
                onClick={() => onOpenFooterTopic('contact')}
                className="text-left font-body text-body-sm hover:underline"
              >
                Contact Newsroom
              </button>
              <button
                type="button"
                onClick={() => onOpenFooterTopic('rss')}
                className="text-left font-body text-body-sm hover:underline"
              >
                RSS &amp; API
              </button>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-label text-label-md text-[#A5B0CB]">
          <span>© 2026 NeuralScope Media. Built for open AI journalism.</span>
          <span>San Francisco • London • Zurich</span>
        </div>
      </div>
    </footer>
  );
}
