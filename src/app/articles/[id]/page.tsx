import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NeuralScopeApp } from '../../../components/NeuralScopeApp';
import { ALL_ARTICLES } from '../../../data/editorialData';

interface ArticlePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return ALL_ARTICLES.map((article) => ({
    id: article.id,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const article = ALL_ARTICLES.find((a) => a.id === id);

  if (!article) {
    return {
      title: 'Article Not Found — NeuralScope',
    };
  }

  return {
    title: `${article.title} — NeuralScope`,
    description: article.deck,
    openGraph: {
      title: article.title,
      description: article.deck,
      type: 'article',
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;
  const article = ALL_ARTICLES.find((a) => a.id === id);

  if (!article) {
    notFound();
  }

  return <NeuralScopeApp initialArticleId={article.id} />;
}
