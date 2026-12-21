import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import BackToTopButton from '@/components/BackToTopButton';
import { NAV_LINKS, SERVICES, SITE_INFO } from '@/lib/innobox-data';

export default function Footer() {
  return (
    <footer className="border-t border-white/12 bg-[#050505] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="InnoBox Home"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
            >
              <BrandLogo />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-[1.65] text-[#B8B8B8]">
              {SITE_INFO.shortDescription}
            </p>
            <p className="mt-6 text-[13px] text-[#8A8A8A]">
              Collaborating with the next generation of innovators and educators.
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h2 className="text-[12px] font-medium tracking-[0.04em] text-[#8A8A8A]">
              Navigation
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.filter((l) => l.href !== '/#approach').map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#B8B8B8] transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#approach"
                  className="text-[14px] text-[#B8B8B8] transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
                >
                  Our Approach
                </Link>
              </li>
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-2">
            <h2 className="text-[12px] font-medium tracking-[0.04em] text-[#8A8A8A]">
              Services
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-[14px] text-[#B8B8B8] transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact column */}
          <div className="lg:col-span-3">
            <h2 className="text-[12px] font-medium tracking-[0.04em] text-[#8A8A8A]">
              Contact
            </h2>
            <div className="mt-5 flex flex-col gap-4 text-[14px] leading-[1.6] text-[#B8B8B8]">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="group inline-flex w-fit items-center gap-1.5 text-white transition-colors hover:text-[#4B8CF0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
              >
                <span>{SITE_INFO.email}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#8A8A8A] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4B8CF0]"
                  aria-hidden="true"
                />
              </a>
              <div>
                <p className="text-[12px] text-[#8A8A8A]">Opening hours</p>
                <p className="tabular-nums text-[#B8B8B8]">{SITE_INFO.hours}</p>
              </div>
              <div>
                <p className="text-[12px] text-[#8A8A8A]">Registered office</p>
                <address className="not-italic text-[#B8B8B8]">
                  {SITE_INFO.registeredOffice}
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/12 pt-8 text-[13px] text-[#8A8A8A] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE_INFO.copyrightYear} {SITE_INFO.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <p className="text-[#8A8A8A]">Research &amp; Innovation Consultancy · United Kingdom</p>
            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
