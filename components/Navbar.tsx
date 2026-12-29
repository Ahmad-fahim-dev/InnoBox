'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { ThemeMenuButton, ThemeSegmented } from '@/components/ThemeSwitch';
import { NAV_LINKS } from '@/lib/innobox-data';

/**
 * Glass navigation bar (liquid-glass.md › Review checklist: glass only on the
 * floating functional layer). 52–64 px tall, hairline appears on scroll,
 * one prominent "Let's Talk" button (buttons.md › Style: one or two prominent
 * buttons per view). Below 900 px it becomes a sheet with 44 px rows.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the sheet and return focus to the toggle. Called from the Esc
  // handler, the popstate listener (back/forward navigation) and the in-sheet
  // link clicks below, so every close path restores a known focus anchor.
  const closeSheet = useCallback(() => {
    setOpenForPath(null);
    toggleRef.current?.focus();
  }, []);

  // Back/forward navigation while the sheet is open.
  useEffect(() => {
    window.addEventListener('popstate', closeSheet);
    return () => window.removeEventListener('popstate', closeSheet);
  }, [closeSheet]);

  // Esc closes the sheet.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeSheet();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, closeSheet]);

  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-separator bg-glass-bg backdrop-blur-[var(--glass-blur)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-6 px-4 sm:px-5 lg:h-16">
        <Link
          href="/"
          aria-label="InnoBox Home"
          className="inline-flex min-h-[44px] shrink-0 items-center"
        >
          <BrandLogo priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium transition-colors duration-150 ${
                  active ? 'text-label' : 'text-label-2 hover:text-label'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            className="hidden min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md bg-accent-fill px-5 text-[0.9375rem] font-semibold text-white transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85 md:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <ThemeMenuButton />

          <button
            ref={toggleRef}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-label transition-colors duration-150 hover:bg-fill-2 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="border-t border-separator bg-bg-elevated px-4 pb-6 pt-2 sm:px-5 md:hidden"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeSheet}
                    aria-current={active ? 'page' : undefined}
                    className={`-mx-3 flex min-h-[44px] items-center justify-between rounded-sm px-3 text-[1.0625rem] transition-colors duration-150 ${
                      active
                        ? 'bg-fill-2 font-semibold text-accent-text'
                        : 'text-label hover:bg-fill-2'
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-4">
              <Link
                href="/contact"
                onClick={closeSheet}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-accent-fill px-6 text-[1.0625rem] font-semibold text-white transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 border-t border-separator pt-4">
              <ThemeSegmented />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
