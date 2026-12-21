'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Zero-lag 1:1 scroll parallax transforms
  const photoY = useTransform(scrollYProgress, [0, 1], ['0px', '28px']);
  const prismY = useTransform(scrollYProgress, [0, 1], ['0px', '-22px']);

  // Subtle mouse-responsive 3D tilt for desktop glass frame
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] pt-24 lg:pt-28"
    >
      {/* Subtle cobalt atmospheric wash (zero blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-[12%] z-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(52,120,229,0.16)_0%,rgba(52,120,229,0.04)_44%,transparent_72%)]"
      />

      {/* Editorial split composition: text left + collaborating team & 3D glass sculpture right */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 pb-12 pt-8 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pb-16 lg:pt-10">
        {/* Left: Dominant editorial typography */}
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0.92, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[12px] tracking-[0.08em] text-[#B7B7B7] sm:text-[13px]"
          >
            Research &amp; Innovation Consultancy
            <span className="hidden sm:inline"> · London, UK</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0.94, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-[clamp(2.9rem,6.1vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white text-balance"
          >
            Where Research
            <br />
            Meets Innovation.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0.94, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[48ch] text-[16px] leading-[1.68] text-[#B7B7B7] sm:text-[18px]"
          >
            Turning ambitious ideas into meaningful solutions through research,
            technology and collaboration—partnering with academic researchers,
            businesses and innovators.
          </motion.p>

          <motion.div
            initial={{ opacity: 0.95, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#expertise"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap bg-white px-7 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-black transition-colors duration-150 hover:bg-[#3478E5] hover:text-white active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
            >
              <span>Explore Our Expertise</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap border border-white/25 bg-[#0B0B0B] px-7 py-3.5 text-[14px] font-medium tracking-[0.01em] text-white transition-colors duration-150 hover:border-white hover:bg-white/10 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
            >
              <span>Let&apos;s Work Together</span>
            </Link>
          </motion.div>
        </div>

        {/* Right: Collaborating team photograph + layered interactive 3D glass/titanium structure */}
        <div className="perspective-1200 relative lg:col-span-6">
          <div
            className="relative preserve-3d transition-transform duration-200 ease-out"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            {/* Primary documentary photograph */}
            <motion.div
              style={{ y: photoY }}
              className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-white/12 bg-[#121212] will-change-transform sm:aspect-[16/10]"
            >
              <Image
                src="/images/hero-team.jpg"
                alt="Diverse researchers, engineers, and innovation consultants collaborating around a conference table overlooking London"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
              {/* Subtle cinematic contrast scrims */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/45 via-transparent to-transparent"
              />
            </motion.div>

            {/* Layered 3D titanium & cobalt glass sculpture inset (desktop & tablet) */}
            <motion.div
              style={{ y: prismY, transform: 'translateZ(36px)' }}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -left-5 hidden aspect-square w-28 overflow-hidden rounded-lg border border-[#3478E5]/45 bg-[#050505] shadow-2xl shadow-black/85 will-change-transform sm:block md:w-32 lg:-bottom-10 lg:-left-9 lg:w-36"
            >
              <Image
                src="/images/hero-sculpture.jpg"
                alt=""
                fill
                sizes="144px"
                referrerPolicy="no-referrer"
                className="object-cover object-[76%_center] scale-[1.12]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#3478E5]/18 via-transparent to-white/5" />
            </motion.div>
          </div>

          <p className="mt-4 text-right text-[12px] text-[#8A8A8A] sm:mt-11 sm:pl-32 sm:text-left lg:pl-36">
            Illustrative photography · Multidisciplinary research and innovation collaboration
          </p>
        </div>
      </div>

      {/* Bottom scroll invitation */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-white/10 px-5 py-5 sm:px-8 lg:px-12">
        <a
          href="#about"
          className="group inline-flex items-center gap-2.5 text-[12px] tracking-[0.05em] text-[#B7B7B7] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3478E5]"
        >
          <span>Scroll to explore</span>
          <ArrowDown
            className="h-3.5 w-3.5 text-[#3478E5] transition-transform duration-150 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
        <span className="hidden text-[12px] tracking-[0.02em] text-[#8A8A8A] sm:inline">
          Research · People · Technology · Collaboration · Impact
        </span>
      </div>
    </section>
  );
}
