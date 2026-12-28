import Image from 'next/image';

interface BrandLogoProps {
  priority?: boolean;
  className?: string;
}

/**
 * Logo swap by appearance: dark wordmark on light backgrounds,
 * white wordmark on dark backgrounds (dark-mode.md › Icons and images).
 * The logo artwork itself is never redrawn or recoloured.
 */
export default function BrandLogo({ priority = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src="/brand/innobox-logo-original.png"
        alt="InnoBox"
        width={1255}
        height={199}
        priority={priority}
        referrerPolicy="no-referrer"
        className="h-[22px] w-auto select-none object-contain md:h-[25px] dark:hidden"
      />
      <Image
        src="/brand/innobox-logo.png"
        alt=""
        width={1255}
        height={199}
        priority={priority}
        referrerPolicy="no-referrer"
        aria-hidden="true"
        className="hidden h-[22px] w-auto select-none object-contain md:h-[25px] dark:block"
      />
    </span>
  );
}
