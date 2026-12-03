import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NeuralScope — AI, Machine Learning & Technology',
  description:
    'Independent AI, Machine Learning & Technology journalism, benchmark analysis, AI tool comparisons, and hands-on tutorials.',
  openGraph: {
    title: 'NeuralScope — AI, Machine Learning & Technology',
    description:
      'Independent AI, Machine Learning & Technology journalism, benchmark analysis, AI tool comparisons, and hands-on tutorials.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeuralScope — AI, Machine Learning & Technology',
    description:
      'Independent AI, Machine Learning & Technology journalism, benchmark analysis, AI tool comparisons, and hands-on tutorials.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,600;0,700;1,600&family=Commissioner:wght@400;500;600;700&family=Spline+Sans+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('neuralscope_theme');if(s!=='light'){document.documentElement.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary">
        {children}
      </body>
    </html>
  );
}
