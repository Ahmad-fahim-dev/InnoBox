import type { Metadata } from 'next';
import { Manrope, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'InnoBox — Where Research Meets Innovation',
    template: '%s | InnoBox',
  },
  description:
    'InnoBox partners with academic researchers, businesses, and innovators to transform ambitious ideas into meaningful solutions through research, technology, and collaboration.',
  openGraph: {
    title: 'InnoBox — Where Research Meets Innovation',
    description:
      'Research and innovation consultancy supporting ideation, prototyping, commercialization, technology transfer, scouting, and innovation training.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'InnoBox',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InnoBox — Where Research Meets Innovation',
    description:
      'Research and innovation consultancy serving academic and industry researchers across the UK and beyond.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${ibmPlexMono.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-black font-sans text-white antialiased"
      >
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#3478E5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="min-h-screen bg-black">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
