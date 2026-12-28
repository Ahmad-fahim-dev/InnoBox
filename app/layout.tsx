import type { Metadata, Viewport } from 'next';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body suppressHydrationWarning className="min-h-screen bg-bg font-sans text-label antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent-fill focus:px-4 focus:py-2 focus:text-[0.9375rem] focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="min-h-screen bg-bg">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
