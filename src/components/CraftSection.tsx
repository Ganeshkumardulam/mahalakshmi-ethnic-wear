"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";
import { MagneticButton } from "./MagneticButton";

export function CraftSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = usePerformanceTier();
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  const progressScale = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.34) setActiveStep(0);
    else if (latest < 0.66) setActiveStep(1);
    else setActiveStep(2);
  });

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="relative bg-[#4A1028] text-[#F8F3EC]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[1.02fr_0.98fr]">
        {/* Left Sticky Visual Column */}
        <div className="relative min-h-[460px] overflow-hidden bg-[#2A1018] lg:sticky lg:top-0 lg:h-[100svh]">
          <img
            src={siteConfig.craft.image}
            alt="Your Boutique Akka smiling in a bright pink custom ethnic outfit"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[center_22%] transition-transform duration-1000"
          />

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(42,16,24,0.8) 0%, rgba(42,16,24,0.12) 48%, rgba(42,16,24,0.3) 100%)",
            }}
          />

          <span className="absolute bottom-8 left-7 z-10 text-[9px] font-semibold tracking-[0.22em] text-[#F3DFB8] uppercase sm:left-10">
            {siteConfig.craft.imageCaption}
          </span>

          {/* Rotating Circular SVG "Made by Hand" Badge */}
          <div
            className="absolute right-6 bottom-6 z-10 flex h-28 w-28 items-center justify-center rounded-full border border-[#D9B26F]/55 bg-[#2A1018]/85 shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-md sm:right-9 sm:bottom-9 sm:h-32 sm:w-32"
            aria-label="Made by hand badge"
          >
            <svg
              viewBox="0 0 120 120"
              className="animate-spin-slow h-full w-full p-1.5"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="craftCirclePath"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <text
                fill="#F3DFB8"
                fontSize="9.4"
                fontWeight="600"
                letterSpacing="2.8"
              >
                <textPath href="#craftCirclePath">
                  {siteConfig.craft.sealText}
                </textPath>
              </text>
            </svg>
            <span
              className="absolute text-xl text-[#D9B26F]"
              aria-hidden="true"
            >
              ✳
            </span>
          </div>
        </div>

        {/* Right Scroll-Activated Craft Story */}
        <div className="flex flex-col justify-center px-6 py-20 sm:px-12 md:py-28 lg:px-16 lg:py-36">
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#D9B26F] uppercase"
          >
            <span className="h-[1px] w-7 bg-current" />
            <span>{siteConfig.craft.eyebrow}</span>
          </motion.div>

          <h2 className="font-editorial mt-5 text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[1.02] font-normal tracking-[-0.04em] text-[#FFFDF9]">
            {siteConfig.craft.titleLine1}
            <br />
            <em className="gold-shimmer-text italic">
              {siteConfig.craft.titleAccent}
            </em>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-[1.9] text-[#F8F3EC]/82 sm:text-[15px]">
            {siteConfig.craft.copy}
          </p>

          {/* Scroll-activated 3 Steps with animated vertical progress line */}
          <div className="relative mt-12 space-y-2 pl-7 sm:pl-9">
            {/* Track & animated gold fill */}
            <div
              className="absolute top-2 bottom-2 left-1.5 w-[1.5px] bg-[#D9B26F]/20"
              aria-hidden="true"
            >
              <motion.div
                style={{ scaleY: reducedMotion ? 1 : progressScale }}
                className="h-full w-full origin-top bg-gradient-to-b from-[#D9B26F] via-[#F3DFB8] to-[#D9B26F]"
              />
            </div>

            {siteConfig.craft.steps.map((step, index) => {
              const isActive = reducedMotion || index <= activeStep;
              const isCurrent = !reducedMotion && index === activeStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`group relative flex w-full items-start gap-5 border-t border-[#D9B26F]/20 py-6 text-left transition-all duration-500 ${
                    isActive ? "opacity-100" : "opacity-45 hover:opacity-75"
                  }`}
                >
                  {/* Step dot on progress track */}
                  <span
                    className={`absolute top-8 -left-[25px] h-3 w-3 rounded-full border transition-all duration-500 sm:-left-[33px] ${
                      isCurrent
                        ? "scale-125 border-[#F3DFB8] bg-[#D9B26F] shadow-[0_0_16px_rgba(217,178,111,0.8)]"
                        : isActive
                          ? "border-[#D9B26F] bg-[#D9B26F]"
                          : "border-[#D9B26F]/40 bg-[#4A1028]"
                    }`}
                    aria-hidden="true"
                  />

                  <span
                    className={`font-editorial text-2xl transition-colors duration-300 ${
                      isActive ? "text-[#F3DFB8]" : "text-[#D9B26F]/50"
                    }`}
                  >
                    {step.number}
                  </span>

                  <div>
                    <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#F3DFB8] uppercase">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F8F3EC]/78 sm:text-sm">
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-10">
            <MagneticButton
              href={siteConfig.craft.cta.href}
              cursorLabel="Chat"
              className="border border-[#D9B26F] bg-transparent px-7 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#FFF5E4] uppercase hover:bg-[#D9B26F] hover:text-[#2A1018]"
            >
              <span>{siteConfig.craft.cta.label}</span>
              <ArrowUpRight className="h-4 w-4 text-[#D9B26F] transition-colors group-hover:text-[#2A1018]" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
