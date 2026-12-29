'use client';

/**
 * Light / Dark / System appearance switch (human-interface.md › Color:
 * respect the visitor's explicit choice instead of inferring it).
 *
 * The choice is stored under `innobox-theme` and read through
 * useSyncExternalStore, so server render and hydration agree (server snapshot
 * is "system") without a hydration warning. It is applied as `data-theme` on
 * <html>; app/globals.css turns that into `color-scheme`, which the
 * light-dark() colour tokens follow. Choosing System removes the attribute
 * (and the stored value) so the OS setting rules again. The no-flash
 * bootstrap that applies a saved choice before first paint lives inline in
 * app/layout.tsx and mirrors the logic below.
 */

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { Check, Monitor, Moon, Sun } from 'lucide-react';

type ThemeChoice = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'innobox-theme';
const THEME_COLORS = { light: '#f2f2f7', dark: '#000000' } as const;

const OPTIONS: Array<{ value: ThemeChoice; label: string; icon: typeof Sun }> = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

/* ------------------------------------------------------------------ */
/* External store: the saved choice in localStorage.                    */
/* ------------------------------------------------------------------ */

const listeners = new Set<() => void>();

function notifyThemeChanged() {
  listeners.forEach((listener) => listener());
}

function subscribeToTheme(onStoreChange: () => void): () => void {
  listeners.add(onStoreChange);
  // Another tab changed the appearance: apply it here too.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      applyTheme(readStoredChoice(), false);
      onStoreChange();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener('storage', onStorage);
  };
}

function readStoredChoice(): ThemeChoice {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : 'system';
  } catch {
    return 'system';
  }
}

function getThemeSnapshot(): ThemeChoice {
  return readStoredChoice();
}

function getThemeServerSnapshot(): ThemeChoice {
  return 'system';
}

/**
 * Browser-bar colour. An explicit Light / Dark choice pins both metas; System
 * restores the canonical media-scoped pair so the browser follows OS changes
 * natively, with no JavaScript involved.
 */
function syncBrowserBar(choice: ThemeChoice) {
  const explicit = choice === 'system' ? null : choice;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    const side = (meta.getAttribute('media') || '').includes('dark') ? 'dark' : 'light';
    meta.setAttribute('content', THEME_COLORS[explicit ?? side]);
  });
}

/**
 * Keeps exactly one theme-color meta per side (light / dark).
 *
 * The no-flash bootstrap rewrites the meta contents before first paint, and
 * React recovers the "changed" head elements during hydration by rendering
 * fresh ones, which leaves one duplicate meta behind. Dropping duplicates
 * keeps the browser bar reading a single value per side. Attribute updates
 * from syncBrowserBar alone do not retrigger that recovery, so this only
 * needs to watch childList.
 */
function dedupeThemeColorMetas() {
  const seen = new Set<string>();
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const side = (meta.getAttribute('media') || '').includes('dark') ? 'dark' : 'light';
    if (seen.has(side)) {
      meta.remove();
    } else {
      seen.add(side);
    }
  });
}

/** Applies the choice to the document and the browser-bar colour. */
function applyTheme(choice: ThemeChoice, animate: boolean) {
  const root = document.documentElement;
  if (choice === 'system') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', choice);
  }

  syncBrowserBar(choice);

  // Brief colour cross-fade (see globals.css); never on load, never for
  // visitors with reduced motion.
  if (animate) {
    root.classList.add('theme-switching');
    window.setTimeout(() => root.classList.remove('theme-switching'), 220);
  }
}

const setTheme = (choice: ThemeChoice) => {
  try {
    if (choice === 'system') {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, choice);
    }
  } catch {
    // Private browsing or storage quota: the choice still holds for this
    // visit, it just is not remembered.
  }
  applyTheme(choice, true);
  notifyThemeChanged();
};

type UseTheme = {
  theme: ThemeChoice;
  setTheme: (choice: ThemeChoice) => void;
};

function useTheme(): UseTheme {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getThemeServerSnapshot);
  return useMemo(() => ({ theme, setTheme }), [theme]);
}

/**
 * Re-applies the stored choice once after hydration (the pre-paint bootstrap
 * in app/layout.tsx already did the visual work, this re-normalises the
 * browser-bar metas). While on System the document is left to CSS and the
 * media-scoped meta pair, so OS changes are followed natively.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme } = useTheme();

  useEffect(() => {
    applyTheme(theme, false);

    // React's head recovery can also run after this effect (metadata arrives
    // through a suspended boundary), so keep watching and deduplicating until
    // the component unmounts. childList mutations are rare after load, which
    // keeps this observer effectively free.
    dedupeThemeColorMetas();
    const observer = new MutationObserver(dedupeThemeColorMetas);
    observer.observe(document.head, { childList: true });
    return () => observer.disconnect();
  }, [theme]);

  return <>{children}</>;
}

/* ------------------------------------------------------------------ */
/* Desktop: an icon button in the navbar opening a small menu.         */
/* ------------------------------------------------------------------ */

export function ThemeMenuButton() {
  const { theme, setTheme: setChoice } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const CurrentIcon = OPTIONS.find((option) => option.value === theme)?.icon ?? Monitor;
  const currentLabel = OPTIONS.find((option) => option.value === theme)?.label ?? 'System';

  const openMenu = () => {
    setOpen(true);
    // Roving focus lands on the current choice when the menu opens.
    window.requestAnimationFrame(() => {
      const current = menuRef.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]');
      const items = menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]');
      (current ?? items?.[0])?.focus();
    });
  };

  const closeMenu = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }, []);

  // Outside pointer press closes the menu.
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key === 'Tab') {
      closeMenu(false);
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? [],
    );
    if (items.length === 0) return;
    event.preventDefault();
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      event.key === 'ArrowDown'
        ? (index + 1) % items.length
        : (index - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div ref={containerRef} className="relative hidden md:block" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={`Colour appearance: ${currentLabel}. Change`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => (open ? closeMenu(false) : openMenu())}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-label transition-colors duration-150 hover:bg-fill-2"
      >
        <CurrentIcon className="h-5 w-5" aria-hidden="true" />
      </button>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Colour appearance"
          className="absolute right-0 top-[calc(100%+8px)] w-44 rounded-lg border border-separator bg-bg-elevated p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.14)]"
        >
          {OPTIONS.map(({ value, label, icon: Icon }) => {
            const selected = theme === value;
            return (
              <button
                key={value}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  setChoice(value);
                  closeMenu();
                }}
                className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-[10px] px-3 text-[0.9375rem] transition-colors duration-150 ${
                  selected
                    ? 'bg-fill-2 font-semibold text-accent-text'
                    : 'text-label hover:bg-fill-2'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="flex-1 text-left">{label}</span>
                {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile: a three-part segmented control inside the navigation sheet.  */
/* ------------------------------------------------------------------ */

export function ThemeSegmented() {
  const { theme, setTheme: setChoice } = useTheme();
  return (
    <div role="radiogroup" aria-label="Colour appearance" className="flex rounded-lg bg-fill-3 p-1">
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const selected = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => setChoice(value)}
            className={`flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[10px] px-2 text-[0.9375rem] transition-colors duration-150 ${
              selected
                ? 'bg-bg-cell font-semibold text-label shadow-[0_1px_2px_rgba(0,0,0,0.14)]'
                : 'text-label-2'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
