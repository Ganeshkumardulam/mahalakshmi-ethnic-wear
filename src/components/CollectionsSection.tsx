"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

interface CollectionsSectionProps {
  onSelectInterest?: (interest: string) => void;
}

function CollectionCard({
  item,
  index,
  onSelectInterest,
  staggerY,
}: {
  item: (typeof siteConfig.collections.items)[number];
  index: number;
  onSelectInterest?: (interest: string) => void;
  staggerY: ReturnType<typeof useTransform<number, number>>;
}) {
  const { reducedMotion, isTouchDevice } = usePerformanceTier();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false });

  const handleMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || isTouchDevice || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 11,
      ry: (px - 0.5) * 11,
      gx: px * 100,
      gy: py * 100,
      hover: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false });
  };

  return (
    <motion.div
      style={reducedMotion || isTouchDevice ? undefined : { y: staggerY }}
      initial={reducedMotion ? undefined : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <a
        href={item.href}
        onClick={() => onSelectInterest?.(item.interest)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        data-cursor="View"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.hover
            ? "transform 0.1s ease-out, box-shadow 0.35s ease"
            : "transform 0.45s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease",
        }}
        className="group relative block aspect-[3/4.2] overflow-hidden bg-[#2A1018] shadow-[0_18px_44px_rgba(42,16,24,0.14)] hover:shadow-[0_28px_60px_rgba(74,16,40,0.32)]"
      >
        {/* Image with zoom on hover */}
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: item.objectPosition }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />

        {/* Dark maroon editorial gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1018]/92 via-[#2A1018]/30 to-transparent" />

        {/* Dynamic specular glare / light reflection effect */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(243,223,184,0.28), transparent 70%)`,
          }}
          aria-hidden="true"
        />

        {/* Top index badge */}
        <span className="absolute top-4 left-4 z-10 border border-[#D9B26F]/35 bg-[#2A1018]/65 px-2.5 py-1 text-[8px] font-medium tracking-[0.18em] text-[#F3DFB8] backdrop-blur-md">
          {item.number}
        </span>

        {/* Bottom Caption + Morphing Gold Circle Arrow */}
        <div className="absolute right-4 bottom-5 left-4 z-10 flex items-end justify-between gap-3">
          <div>
            <span className="block text-[8px] font-semibold tracking-[0.2em] text-[#D9B26F] uppercase">
              {item.subtitle}
            </span>
            <h3 className="font-editorial mt-1.5 text-xl leading-tight font-normal text-[#FFFDF9] sm:text-2xl lg:text-[26px]">
              {item.title}
            </h3>
          </div>

          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9B26F]/55 text-[#F3DFB8] transition-all duration-300 group-hover:scale-110 group-hover:border-[#D9B26F] group-hover:bg-[#D9B26F] group-hover:text-[#2A1018]"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </a>
    </motion.div>
  );
}

export function CollectionsSection({ onSelectInterest }: CollectionsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Staggered editorial column parallax that aligns gracefully as you scroll through
  const yEven = useTransform(scrollYProgress, [0, 0.6, 1], [28, 0, -14]);
  const yOdd = useTransform(scrollYProgress, [0, 0.6, 1], [-18, 12, 24]);

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="relative overflow-hidden bg-[var(--paper)] px-6 py-24 text-[var(--ink)] transition-colors duration-500 sm:px-10 md:py-32 lg:px-14"
    >
      {/* Section Heading */}
      <div
        id="womens-wear"
        className="mx-auto mb-12 flex max-w-[1400px] flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
      >
        <div>
          <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#8B6740] uppercase">
            <span className="h-[1px] w-7 bg-current" />
            <span>{siteConfig.collections.eyebrow}</span>
          </div>
          <h2 className="font-editorial mt-4 text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.06] font-normal tracking-[-0.04em]">
            {siteConfig.collections.titleLine1}
            <br />
            <em className="italic text-[#5C1A33]">
              {siteConfig.collections.titleAccent}
            </em>
          </h2>
        </div>

        <p className="max-w-xs text-xs leading-[1.85] whitespace-pre-line text-[var(--muted)] sm:text-[13px]">
          {siteConfig.collections.aside}
        </p>
      </div>

      {/* 4 Tall Staggered Editorial Cards */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {siteConfig.collections.items.map((item, idx) => (
          <CollectionCard
            key={item.number}
            item={item}
            index={idx}
            onSelectInterest={onSelectInterest}
            staggerY={idx % 2 === 0 ? yEven : yOdd}
          />
        ))}
      </div>

      {/* Section Footnote */}
      <div className="mx-auto mt-12 flex max-w-[1400px] flex-col items-start justify-between gap-4 border-t border-[#D9B26F]/25 pt-7 sm:flex-row sm:items-center">
        <span className="text-[9px] font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
          {siteConfig.collections.footNote}
        </span>
        <a
          href={siteConfig.collections.footCta.href}
          data-cursor="Enquire"
          className="group inline-flex items-center gap-3 border-b border-[#5C1A33]/35 pb-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#5C1A33] uppercase transition-colors hover:border-[#D9B26F] hover:text-[#4A1028]"
        >
          <span>{siteConfig.collections.footCta.label}</span>
          <ArrowUpRight className="h-4 w-4 text-[#D9B26F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
