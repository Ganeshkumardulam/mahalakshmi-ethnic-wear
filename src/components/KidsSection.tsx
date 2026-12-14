"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

interface KidsSectionProps {
  onSelectInterest?: (interest: string) => void;
}

export function KidsSection({ onSelectInterest }: KidsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion, isTouchDevice } = usePerformanceTier();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const frameY = useTransform(scrollYProgress, [0, 1], [-22, 26]);
  const disableParallax = reducedMotion || isTouchDevice;

  return (
    <section
      ref={sectionRef}
      id="kids"
      className="relative overflow-hidden bg-[#EFE6D8] px-6 py-24 text-[#242020] sm:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        {/* Left: Kidswear Portrait inside Parallax Frame + Floating Gold Decorative Motif */}
        <div className="relative mx-auto w-full max-w-[480px]">
          {/* Floating rotating antique gold lotus/star emblem */}
          <motion.div
            style={disableParallax ? undefined : { y: frameY }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-7 -left-7 z-20 flex h-20 w-20 items-center justify-center rounded-full border border-[#D9B26F]/70 bg-[#4A1028] text-[#F3DFB8] shadow-[0_12px_30px_rgba(42,16,24,0.28)]"
          >
            <svg
              viewBox="0 0 64 64"
              className="animate-spin-slow h-11 w-11 text-[#D9B26F]"
              fill="none"
            >
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="0.8"
                strokeDasharray="3 4"
              />
              <path
                d="M32 10C35 22 42 29 54 32C42 35 35 42 32 54C29 42 22 35 10 32C22 29 29 22 32 10Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>

          {/* Offset Gold Decorative Frame */}
          <motion.div
            style={disableParallax ? undefined : { y: frameY }}
            className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 border border-[#D9B26F]/65 sm:translate-x-5 sm:translate-y-5"
            aria-hidden="true"
          />

          {/* Main Portrait */}
          <motion.div
            style={disableParallax ? undefined : { y: imageY }}
            className="group relative aspect-[4/5] overflow-hidden bg-[#D9C9B8] shadow-[0_24px_60px_rgba(42,16,24,0.18)]"
            data-cursor="View"
          >
            <img
              src={siteConfig.kids.image}
              alt={siteConfig.kids.alt}
              width={1584}
              height={2400}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[center_28%] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 border border-[#FFFDF9]/50" />
          </motion.div>
        </div>

        {/* Right: Editorial Copy & Fill-on-Hover CTA */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#8B6740] uppercase">
            <span className="h-[1px] w-7 bg-current" />
            <span>{siteConfig.kids.eyebrow}</span>
          </div>

          <h2 className="font-editorial mt-5 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] font-normal tracking-[-0.04em] text-[#242020]">
            {siteConfig.kids.titleLine1}
            <br />
            <em className="italic text-[#5C1A33]">
              {siteConfig.kids.titleAccent}
            </em>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-[1.9] text-[#5D544D] sm:text-[15px]">
            {siteConfig.kids.copy}
          </p>

          {/* Fill-on-hover animated button */}
          <div className="mt-9">
            <a
              href={siteConfig.kids.cta.href}
              onClick={() => onSelectInterest?.(siteConfig.kids.cta.interest)}
              data-cursor="Explore"
              className="group relative inline-flex items-center gap-5 overflow-hidden border border-[#4A1028] bg-[#4A1028] px-7 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#FFFDF9] uppercase shadow-[0_12px_30px_rgba(74,16,40,0.22)] transition-colors duration-300"
            >
              <span
                className="absolute inset-0 -translate-x-full bg-[#D9B26F] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                aria-hidden="true"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-[#2A1018]">
                {siteConfig.kids.cta.label}
              </span>
              <ArrowUpRight className="relative z-10 h-4 w-4 text-[#D9B26F] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2A1018]" />
            </a>
          </div>

          <span className="mt-6 block text-[9px] font-medium tracking-[0.18em] text-[#7D6C5A] uppercase">
            {siteConfig.kids.note}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
