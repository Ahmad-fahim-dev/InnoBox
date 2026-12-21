'use client';

import { ArrowUp } from 'lucide-react';

export default function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="group inline-flex items-center gap-1.5 text-[13px] text-[#B8B8B8] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
    >
      <span>Back to top</span>
      <ArrowUp
        className="h-3.5 w-3.5 text-[#3478E5] transition-transform duration-150 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
