'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { NAV_LINKS } from '@/lib/innobox-data';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-150 ${
        scrolled || menuOpen
          ? 'border-b border-white/12 bg-black/90 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-black/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-[72px] lg:px-12">
        {/* Zone 1: Brand mark */}
        <Link
          href="/"
          aria-label="InnoBox Home"
          className="inline-flex shrink-0 items-center py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
        >
          <BrandLogo priority />
        </Link>

        {/* Zone 2: Primary navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative shrink-0 whitespace-nowrap py-2 text-[14px] font-medium tracking-[0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5] ${
                  active ? 'text-white' : 'text-[#B8B8B8] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#3478E5] transition-opacity duration-150 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action / mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/contact"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap border border-white/20 bg-white px-5 py-2.5 text-[13px] font-semibold tracking-[0.01em] text-black transition-colors duration-150 hover:border-[#3478E5] hover:bg-[#3478E5] hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5] lg:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-colors duration-150 hover:border-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3478E5] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Zero-lag 1:1 reading progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-[#3478E5] transition-opacity duration-150 ${
          scrolled ? 'opacity-90' : 'opacity-0'
        }`}
      />

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-white/12 bg-black/96 px-5 pb-7 pt-4 backdrop-blur-md sm:px-8 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpenForPath(null)}
                    className={`flex min-h-[48px] items-center justify-between py-3 text-[16px] font-medium transition-colors duration-150 ${
                      active ? 'text-white' : 'text-[#B8B8B8] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span aria-hidden="true" className="h-[2px] w-5 bg-[#3478E5]" />
                    )}
                  </Link>
                );
              })}
            </div>
            <div className="mt-6">
              <Link
                href="/contact"
                onClick={() => setOpenForPath(null)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-white px-6 py-3 text-[14px] font-semibold text-black transition-colors duration-150 hover:bg-[#3478E5] hover:text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
