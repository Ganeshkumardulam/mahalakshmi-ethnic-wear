"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";
import { MagneticButton } from "./MagneticButton";

function FloatingPortraitCard({
  src,
  alt,
  caption,
  className,
  parallaxY,
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
  parallaxY: ReturnType<typeof useTransform<number, number>>;
}) {
  const { reducedMotion, isTouchDevice } = usePerformanceTier();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || isTouchDevice || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };

  return (
    <motion.div
      style={reducedMotion || isTouchDevice ? undefined : { y: parallaxY }}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className={`group relative overflow-hidden border border-[#D9B26F]/35 bg-[#2A1018] shadow-[0_24px_60px_rgba(42,16,24,0.18)] transition-transform duration-300 ease-out ${className ?? ""}`}
      data-cursor="View"
    >
      <div
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.25s ease-out",
        }}
        className="relative h-full w-full"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1018]/85 via-transparent to-transparent" />
        <p className="absolute right-4 bottom-4 left-4 text-[10px] tracking-[0.14em] text-[#F3DFB8] uppercase">
          {caption}
        </p>
      </div>
    </motion.div>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = usePerformanceTier();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0.1, 0.55], [0, 1]);
  const card1Y = useTransform(scrollYProgress, [0, 1], [40, -45]);
  const card2Y = useTransform(scrollYProgress, [0, 1], [-24, 55]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[var(--cream)] px-6 py-24 text-[var(--ink)] transition-colors duration-500 sm:px-10 md:py-32 lg:px-16"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-[28px_1fr] gap-5 md:grid-cols-[72px_1.05fr_0.95fr] md:gap-10 lg:gap-14">
        {/* Vertical Rotated Label + Scroll-Drawn Gold Line */}
        <div className="flex flex-col items-center justify-between py-2">
          <span
            className="text-[9px] font-semibold tracking-[0.26em] text-[#8B6740] uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {siteConfig.about.verticalLabel}
          </span>

          <div className="relative my-6 h-full min-h-[160px] w-[1px] bg-[#D9B26F]/25">
            <motion.div
              style={{ scaleY: reducedMotion ? 1 : lineScale }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#D9B26F] via-[#F3DFB8] to-[#D9B26F]"
            />
          </div>

          <span className="text-xl text-[#D9B26F]" aria-hidden="true">
            ✳
          </span>
        </div>

        {/* Split-Text Editorial Copy */}
        <div className="flex flex-col justify-center py-2">
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#8B6740] uppercase"
          >
            <span className="h-[1px] w-7 bg-current" />
            <span>{siteConfig.about.eyebrow}</span>
          </motion.div>

          <h2 className="font-editorial mt-5 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06] font-normal tracking-[-0.04em]">
            <span className="block overflow-hidden">
              <motion.span
                initial={reducedMotion ? undefined : { y: "105%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {siteConfig.about.titleBefore}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.em
                initial={reducedMotion ? undefined : { y: "105%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.9,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block italic text-[#5C1A33]"
              >
                {siteConfig.about.titleAccent}
              </motion.em>
            </span>
          </h2>

          {/* Animated horizontal gold thread rule */}
          <motion.div
            initial={reducedMotion ? undefined : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 h-[1px] w-32 origin-left bg-gradient-to-r from-[#D9B26F] to-transparent"
          />

          <motion.p
            initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="mt-7 max-w-xl text-sm leading-[1.9] text-[var(--muted)] sm:text-[15px]"
          >
            {siteConfig.about.copy}
          </motion.p>

          <div className="mt-9">
            <MagneticButton
              href={siteConfig.about.cta.href}
              cursorLabel="Enquire"
              strength={0.18}
              className="border-b border-[#5C1A33]/40 pb-2 text-[11px] font-semibold tracking-[0.12em] text-[#5C1A33] uppercase hover:border-[#D9B26F] hover:text-[#4A1028]"
            >
              <span>{siteConfig.about.cta.label}</span>
              <ArrowUpRight className="h-4 w-4 text-[#D9B26F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Floating Parallax Image Cards with 3D Tilt */}
        <div className="col-span-2 mt-8 grid grid-cols-2 gap-4 md:col-span-1 md:mt-0 md:items-center md:gap-5">
          <FloatingPortraitCard
            src={siteConfig.about.cards[0].src}
            alt={siteConfig.about.cards[0].alt}
            caption={siteConfig.about.cards[0].caption}
            parallaxY={card1Y}
            className="aspect-[3/4] translate-y-4 md:translate-y-8"
          />
          <FloatingPortraitCard
            src={siteConfig.about.cards[1].src}
            alt={siteConfig.about.cards[1].alt}
            caption={siteConfig.about.cards[1].caption}
            parallaxY={card2Y}
            className="aspect-[3/4] -translate-y-4 md:-translate-y-6"
          />
        </div>
      </div>
    </section>
  );
}
