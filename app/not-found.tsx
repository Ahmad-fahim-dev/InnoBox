import Link from 'next/link';

/** Styled 404 consistent with the site design system. */
export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center bg-bg">
      <div className="mx-auto max-w-[1100px] px-4 py-20 text-center sm:px-5">
        <p className="text-[1.0625rem] font-semibold text-accent-text">404</p>
        <h1 className="mx-auto mt-3 max-w-[22ch] text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.015em] text-label">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-[1.0625rem] leading-[1.5] text-label-2">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent-fill px-6 text-[1.0625rem] font-semibold text-white transition-[transform,opacity] duration-150 active:scale-[0.97] active:opacity-85"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
