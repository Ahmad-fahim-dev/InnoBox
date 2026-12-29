import type { Metadata, Viewport } from 'next';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeSwitch';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'InnoBox — Where Research Meets Innovation',
    template: '%s | InnoBox',
  },
  description:
    'InnoBox partners with academic researchers, businesses, and innovators to transform ambitious ideas into meaningful solutions through research, technology, and collaboration.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'InnoBox — Where Research Meets Innovation',
    description:
      'Research and innovation consultancy supporting ideation, prototyping, commercialization, technology transfer, scouting, and innovation training.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'InnoBox',
    url: '/',
    images: [
      {
        url: '/images/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Researchers, engineers, and innovation consultants collaborating around a conference table',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InnoBox — Where Research Meets Innovation',
    description:
      'Research and innovation consultancy serving academic and industry researchers across the UK and beyond.',
    images: ['/images/og.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f2f7' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

/* Applies the saved Light / Dark / System choice before the first paint so
   there is no flash of the wrong appearance (skill: respect the visitor's
   explicit choice). It mirrors components/ThemeSwitch.tsx: a saved Light or
   Dark pins data-theme and pins both browser-bar metas; anything else
   (System, first visit, or a private-mode storage error) clears data-theme
   and restores the media-scoped theme-color pair so the browser follows the
   OS natively. try/catch keeps private browsing safe. */
const themeBootstrapScript = `(function () {
  try {
    var theme = localStorage.getItem('innobox-theme');
    var resolved = theme === 'light' || theme === 'dark' ? theme : null;
    if (resolved) {
      document.documentElement.setAttribute('data-theme', resolved);
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (theme !== null) {
        try { localStorage.removeItem('innobox-theme'); } catch (error) {}
      }
    }
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      var side = (metas[i].getAttribute('media') || '').indexOf('dark') !== -1 ? 'dark' : 'light';
      var color = resolved === 'dark' ? '#000000'
        : resolved === 'light' ? '#f2f2f7'
        : side === 'dark' ? '#000000' : '#f2f2f7';
      metas[i].setAttribute('content', color);
    }
  } catch (error) {}
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body suppressHydrationWarning className="min-h-screen bg-bg font-sans text-label antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent-fill focus:px-4 focus:py-2 focus:text-[0.9375rem] focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <ThemeProvider>
            <Navbar />
          </ThemeProvider>
          <main id="main-content" className="min-h-screen bg-bg">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
