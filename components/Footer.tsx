import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import BackToTopButton from '@/components/BackToTopButton';
import { NAV_LINKS, SERVICES, SITE_INFO } from '@/lib/innobox-data';

/** Quiet multi-column footer; rows stack on small widths, 44 px targets. */
export default function Footer() {
  return (
    <footer className="border-t border-separator bg-bg-2">
      <div className="mx-auto max-w-[1100px] px-4 py-16 sm:px-5 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="InnoBox Home"
              className="inline-flex min-h-[44px] items-center"
            >
              <BrandLogo />
            </Link>
            <p className="prose-measure mt-6 text-[0.9375rem] leading-relaxed text-label-2">
              {SITE_INFO.shortDescription}
            </p>
            <p className="mt-6 text-[0.8125rem] leading-relaxed text-label-2">
              Collaborating with the next generation of innovators and educators.
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h2 className="text-[0.8125rem] font-semibold text-label-2">Navigation</h2>
            <ul className="mt-3 flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="-mx-2 flex min-h-[44px] items-center text-[0.9375rem] text-label-2 transition-colors duration-150 hover:text-label"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#approach"
                  className="-mx-2 flex min-h-[44px] items-center text-[0.9375rem] text-label-2 transition-colors duration-150 hover:text-label"
                >
                  Our Approach
                </Link>
              </li>
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-2">
            <h2 className="text-[0.8125rem] font-semibold text-label-2">Services</h2>
            <ul className="mt-3 flex flex-col">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="-mx-2 flex min-h-[44px] items-center text-[0.9375rem] text-label-2 transition-colors duration-150 hover:text-label"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="lg:col-span-3">
            <h2 className="text-[0.8125rem] font-semibold text-label-2">Contact</h2>
            <div className="mt-3 flex flex-col gap-4 text-[0.9375rem] leading-relaxed text-label-2">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex min-h-[44px] w-fit items-center text-accent-text underline-offset-2 hover:underline"
              >
                {SITE_INFO.email}
              </a>
              <div>
                <p className="text-[0.8125rem] text-label-2">Opening hours</p>
                <p className="tabular-nums">{SITE_INFO.hours}</p>
              </div>
              <div>
                <p className="text-[0.8125rem] text-label-2">Registered office</p>
                <address className="not-italic">{SITE_INFO.registeredOffice}</address>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-separator pt-6 text-[0.8125rem] text-label-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE_INFO.copyrightYear} {SITE_INFO.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <p>Research &amp; Innovation Consultancy · United Kingdom</p>
            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
