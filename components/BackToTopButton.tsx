'use client';

import { ArrowUp } from 'lucide-react';

/** Back-to-top link; honors prefers-reduced-motion (motion.md › Best practices). */
export default function BackToTopButton() {
  const handleClick = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="-mx-2 inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[0.8125rem] font-medium text-accent-text underline-offset-2 hover:underline"
    >
      <span>Back to top</span>
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
