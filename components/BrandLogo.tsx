import Image from 'next/image';

interface BrandLogoProps {
  priority?: boolean;
  className?: string;
}

export default function BrandLogo({ priority = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <Image
        src="/brand/innobox-logo.png"
        alt="InnoBox"
        width={1255}
        height={199}
        priority={priority}
        referrerPolicy="no-referrer"
        className="h-[22px] w-auto object-contain select-none md:h-[25px]"
      />
    </span>
  );
}
