import './globals.css';
import { fontVariables } from './fonts';
import { ThemeScript } from '@/components/ThemeScript';
import { SITE_NAME, DESKRIPSI, SITE_URL, PORTFOLIO_URL, jsonLd } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: DESKRIPSI,
  alternates: { canonical: '/' },
  openGraph: {
    title: SITE_NAME,
    description: DESKRIPSI,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={fontVariables} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd() }}
        />
        {/* Next.js mengelola <meta> lain */}
        <ThemeScript />
      </head>
      <body className="min-h-dvh flex flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-3 focus:py-2"
        >Langsung ke konten</a>
        <header className="w-full px-4 py-4 border-b border-line bg-surface">
          <div className="container mx-auto flex items-center justify-between max-w-3xl">
            <span className="font-display text-lg font-bold">Bima Gusto Mahatsafa</span>
            <a
              href={PORTFOLIO_URL}
              className="text-muted underline hover:text-fg transition-colors text-sm"
            >Portfolio</a>
          </div>
        </header>
        <main id="main" className="container max-w-3xl mx-auto flex-1 px-4 py-8">
          {children}
        </main>
        <footer className="w-full border-t border-line bg-surface text-center py-4 text-xs text-muted">
          © {new Date().getFullYear()} {SITE_NAME}
        </footer>
      </body>
    </html>
  );
}
